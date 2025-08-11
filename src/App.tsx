import React, { useMemo, useRef, useState } from "react";
import { SequenceDiagram } from "./components/SequenceDiagram";
import { useWebRTC } from "./hooks/useWebRTC";
import "./styles.css";

export default function App() {
  const logEl = useRef<HTMLDivElement>(null);
  const [remoteText, setRemoteText] = useState("");
  const [msg, setMsg] = useState("");

  const log = useMemo(
    () => (...args: unknown[]) => {
      const line = args.map(a => typeof a === "string" ? a : JSON.stringify(a, null, 2)).join(" ");
      if (logEl.current) logEl.current.textContent += line + "\n";
      // eslint-disable-next-line no-console
      console.log(...args);
    },
    []
  );

  const {
    connected,
    localSDP,
    canCreateAnswer,
    inbox,
    createOffer,
    setRemote,
    createAnswer,
    reset,
    sendMessage
  } = useWebRTC(log);

  return (
    <div className="wrap">
      <h1>最小WebRTC（React）— 手動シグナリング＋DataChannel＋シーケンス図</h1>

      <div className="card">
        <h2>シーケンス図（概念）</h2>
        <SequenceDiagram />
        <div className="hint">このサンプルは STUN（stun:stun.l.google.com:19302）を使用。TURNは未設定です。</div>
      </div>

      <div className="card">
        <h2>手順</h2>
        <ol>
          <li>タブAで <b>Offerを作成</b> → 下の「自分のSDP」をコピー。</li>
          <li>タブBで「相手SDP貼り付け」にペースト → <b>Answerを作成</b> → 出た「自分のSDP」をコピー。</li>
          <li>タブAの「相手SDP貼り付け」にペースト → 接続完了（{connected ? <span className="ok">✅ Connected</span> : "接続待機中…"}）。</li>
        </ol>
        <div className="hint">接続できない場合はネットワークの制約でTURN中継が必要な可能性があります。</div>
      </div>

      <div className="card">
        <h2>シグナリング（手動）</h2>
        <div className="row" role="group" aria-label="操作ボタン">
          <button onClick={createOffer}>Offerを作成</button>
          <button onClick={createAnswer} disabled={!canCreateAnswer}>Answerを作成</button>
          <span aria-live="polite">{connected ? "✅ Connected" : ""}</span>
        </div>
        <p className="hint">「Offerを作成」はA側、「Answerを作成」はB側で相手SDPを適用後に押してください。</p>

        <label htmlFor="local">自分のSDP（コピー用）</label>
        <textarea id="local" readOnly value={localSDP} />

        <label htmlFor="remote">相手SDP貼り付け</label>
        <textarea
          id="remote"
          placeholder="相手のSDPをここに貼り付け"
          value={remoteText}
          onChange={(e) => setRemoteText(e.target.value)}
        />

        <div className="row">
          <button onClick={() => setRemote(remoteText)}>相手SDPを適用</button>
          <button onClick={reset}>リセット</button>
        </div>

        <h3>ログ</h3>
        <div id="log" ref={logEl} className="log" aria-live="polite" />
      </div>

      <div className="card">
        <h2>データチャネル（チャット）</h2>
        <div className="chat">
          <input
            id="msg"
            type="text"
            placeholder="メッセージを入力してEnter"
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && msg.trim()) {
                sendMessage(msg.trim());
                setMsg("");
              }
            }}
            disabled={!connected}
          />
          <div id="inbox" className="log">{inbox}</div>
        </div>
      </div>
    </div>
  );
}
