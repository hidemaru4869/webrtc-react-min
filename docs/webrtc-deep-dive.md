# WebRTC 技術解説（このリポジトリの観点）

## 概要
- WebRTC はブラウザ間の P2P 通信を提供します。本リポジトリは以下の最小構成です。
- `RTCPeerConnection`: ピア間接続の確立/維持。
- `RTCDataChannel`: テキストなど任意データの双方向転送（本サンプルは `chat` チャンネル）。
- SDP/ICE: セッション情報と経路探索。SDP を手動でコピー＆ペーストし、ICE は non-trickle で交換。

## シグナリング（本サンプルの手動方式）
- シグナリング自体は WebRTC 外部の責務（仕様外）。本サンプルでは UI を通じて手動で行います。
- A が `offer` を生成 → B が `answer` を生成 → 互いに `setRemoteDescription` で適用します。

## ICE と STUN/TURN
- 目的: 双方が到達可能な経路（候補）を探す仕組み。
- STUN: グローバル到達可能なアドレスを知るためのサーバ（このサンプルは `stun:stun.l.google.com:19302`）。
- TURN: 直接到達できないときの中継サーバ。企業ネット/対称NATでは必須になる場合あり。
- non-trickle 方式: ICE 収集完了後の SDP に候補を含めて交換（本リポジトリ）。
- コード参照: `src/hooks/useWebRTC.ts` の `waitForIceGatheringComplete` で ICE 収集完了を待機。

### TURN を追加する例
```ts
const servers: RTCConfiguration = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    {
      urls: ['turns:turn.example.com:5349', 'turn:turn.example.com:3478'],
      username: import.meta.env.VITE_TURN_USERNAME,
      credential: import.meta.env.VITE_TURN_CREDENTIAL,
    }
  ]
}
```
- 秘密情報は `VITE_` 接頭辞で環境変数に設定し、HTTPS で配信すること。

## DataChannel の性質
- 既定は信頼性あり・順序保証あり（TCP 的）。
- 映像/音声より遅延が許容されるテレメトリ用途では `ordered: false` や `maxRetransmits` の調整で軽量化可能。
```ts
pc.createDataChannel('chat', { ordered: true /* 既定 */ })
```

## セキュリティ
- 経路は DTLS/SRTP により暗号化。Web 上での利用は HTTPS 配信が前提。
- 外部シグナリングを導入する場合は、認証・レート制限・CSRF トークン等の一般的対策を適用。

## テスト戦略
- 単体: `useWebRTC` の副作用をモック（`RTCPeerConnection`, `RTCDataChannel` をスタブ化）。
- UI: `App` の手順ボタンとログ表示をレンダリングテスト。Vitest + React Testing Library を推奨。

## よくある問題の診断
- 接続が `checking` から進まない: STUN のみでは経路が見つからない可能性。TURN を導入。
- 片方向だけ `connected`: 片方の SDP 未適用や、古い SDP の再利用。両者でリセットして再実施。
- 外部ネットで不安定: HTTPS + TURN を前提にし、企業ネットのプロキシ制約を確認。
