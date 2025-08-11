# WebRTC React 最小サンプル（手動シグナリング + DataChannel + シーケンス図）

このプロジェクトは、React + Vite + TypeScript で構築した **WebRTC の最小実装例**です。  
ブラウザ間で **手動シグナリング** によって P2P 接続を確立し、RTCDataChannel を用いたテキストチャットを行います。  
ページ内には簡易的な **WebRTCシーケンス図（SVG）** も表示します。

---

## 動作要件
- Node.js 18以上
- Chrome / Firefox / Edge / Safari の最新バージョン
- ネットワーク越しに接続する場合は HTTPS または `localhost` 推奨

---

## セットアップ手順

\```bash
# プロジェクト作成（初回のみ）
npm create vite@latest webrtc-react-min -- --template react-ts
cd webrtc-react-min

# 依存関係インストール
npm install

# 開発サーバ起動
npm run dev
\```

起動後、表示されたURL（例: `http://localhost:5173`）を  
**2つのタブ** または別デバイスで開いて利用します。

---

## 使い方（手動シグナリング）

1. **タブA**  
   「Offerを作成」ボタン → 「自分のSDP」を全選択コピー
2. **タブB**  
   「相手SDP貼り付け」にペースト → 「Answerを作成」 → 出てきた「自分のSDP」をコピー
3. **タブA**  
   「相手SDP貼り付け」にペースト → 接続完了（✅ Connected 表示）
4. 接続後、下部チャット欄からメッセージを送信可能

> **注意:**  
> このサンプルは **STUN（stun:stun.l.google.com:19302）** のみ設定しています。  
> NAT環境や企業ネットワークで接続できない場合は **TURNサーバ** が必要です。

---

## 実装概要

- **フック:** `src/hooks/useWebRTC.ts`  
  - RTCPeerConnection / RTCDataChannel の生成・制御
  - non-trickle ICE（ICE候補はSDPに含めて一括交換）
- **コンポーネント:** `src/components/SequenceDiagram.tsx`  
  - Offer / Answer / ICE / DTLS / DataChannel の流れを示す簡易SVG
- **UI:** `src/App.tsx`  
  - SDP入出力、接続状態表示、ログ、チャット欄

---

## よくある問題と対策
- **接続できない**
  - NAT / FW 制限 → TURNサーバを設定
- **Safariで動かない**
  - 古いバージョンのSafariは互換性問題あり、最新版を使用
- **非HTTPSでカメラ・マイクが取得できない**
  - 今回はDataChannelのみだが、メディア利用時はHTTPS必須（localhost除く）

---

## 今後の拡張予定（Codex引き継ぎ用）
- [ ] TURNサーバ対応（Coturn等の導入）
- [ ] 音声・映像対応（`getUserMedia()` + `addTrack()`）
- [ ] トリクルICE対応（`onicecandidate`ごとにcandidate送受信）
- [ ] 自動シグナリング（WebSocketサーバでSDP/candidate交換）
- [ ] UI/UX改善（MUIや接続状態アイコンなど）
- [ ] 状態管理強化（Zustand / Recoil 等）
- [ ] E2Eテスト追加（PlaywrightでP2Pモック）

---

