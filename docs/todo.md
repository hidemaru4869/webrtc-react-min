# TODO（次回以降やること）

- テスト基盤導入: Vitest + React Testing Library + jsdom。`useWebRTC` の単体テストと `App` の描画テストを追加（WebRTC API はモック）。
- CI 整備: GitHub Actions（`npm ci` → `npm run lint` → `npm run build` → `vitest --run`）。バッジを README に追加。
- PR 運用: PR テンプレート、Conventional Commits（commitlint + husky）導入。必要なら CODEOWNERS 設定。
- WebRTC 設定強化: TURN 対応（`VITE_TURN_URL`/`VITE_TURN_USERNAME`/`VITE_TURN_CREDENTIAL`）。`.env.example` を用意し README に記載。
- HTTPS/セキュリティ: 開発時の HTTPS 起動方法（Vite の証明書指定）と本番デプロイ時の HTTPS 前提を明記。
- UX 改善: SDP テキストの「コピー」ボタン、接続ステータスのバッジ化、エラー表示（Toast）。
- アクセシビリティ: ラベル/ロールの見直し、フォーカス管理、コントラスト確認、キーボード操作を網羅。
- 機能拡張: トリクル ICE オプション切替、`getUserMedia` を用いた簡易メディア送受信（プレビュー付き）。
- エラーハンドリング: ICE/接続失敗時のリトライ/リセット動線、ログの要約表示を追加。
- ドキュメント: トラブルシューティング（NAT/ファイアウォール/企業ネット）、ブラウザサポート備考の追記。
- パフォーマンス: ログ更新のレンダリング最適化、`useMemo`/`useCallback` の見直し、DevTools での計測手順を共有。
- ツール整備: 必要に応じ Prettier を導入し ESLint と協調（フォーマット基準の明文化）。
- デプロイ手順: Vercel/Netlify のビルド設定と環境変数の例を追加。
