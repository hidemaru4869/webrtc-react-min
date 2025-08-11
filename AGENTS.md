# Repository Guidelines

## プロジェクト構成とモジュール配置
- `src/`: TypeScript/React 本体。エントリは `src/main.tsx`、ルートは `src/App.tsx`。
- `src/components/`: 再利用可能な UI（例: `SequenceDiagram.tsx`）。
- `src/hooks/`: カスタムフック（例: `useWebRTC.ts`）。
- `src/assets/`: コンポーネント内で使うアセット。静的ファイルは `public/` に配置（そのまま配信）。
- 設定類: `vite.config.ts`, `eslint.config.js`, `tsconfig*.json`。

## ビルド・テスト・開発コマンド
- `npm run dev`: Vite 開発サーバ（HMR）。既定で http://localhost:5173。
- `npm run build`: `tsc -b` で型チェック後、Vite で本番ビルド。
- `npm run preview`: 生成物をローカル配信して動作確認。
- `npm run lint`: ESLint を実行。

## コーディング規約・命名
- 言語: TypeScript + React（Strict 設定有り）。
- Lint: ESLint（`@eslint/js`、`typescript-eslint`、React Hooks/Refresh）。
- インデント: 2 スペース。未使用の変数/引数は禁止（Lint で検出）。
- ファイル: コンポーネントは `PascalCase.tsx`、フックは `useX.ts` 命名。
- インポート: ESM。`any` は避け、明示的な型付けを推奨。

## テスト指針
- 現状フレームワーク未導入。追加する場合は Vitest + React Testing Library を推奨。
- 配置: 対象ファイル横に `*.test.ts(x)`。
- 観点: フック/描画ロジック中心。WebRTC API はモック化。

## コミット・PR ガイドライン
- コミット: Conventional Commits（例: `feat:`, `fix:`, `chore:`, `docs:`）。小さく一貫性のある単位で、命令形で記述。
- PR: 目的/変更概要、UI はスクリーンショット/GIF、再現・確認手順、関連 Issue を含める。`npm run lint`/`npm run build` を通過させる。

## セキュリティ/設定のヒント
- WebRTC: 既定 STUN は `stun:stun.l.google.com:19302`。厳しいネットワークでは TURN と HTTPS を利用。
- 環境変数: クライアント公開は `VITE_` 接頭辞で `import.meta.env` から参照。
- ブラウザ: モダンなエバーグリーンを対象。メディア権限/自動再生ポリシーに注意。
