import React from "react";

export const SequenceDiagram: React.FC = () => {
  return (
    <svg viewBox="0 0 800 280" role="img" aria-label="WebRTCシーケンス図">
      {/* Lifelines */}
      <line x1="150" y1="30" x2="150" y2="250" stroke="#888" strokeDasharray="4 4" />
      <line x1="650" y1="30" x2="650" y2="250" stroke="#888" strokeDasharray="4 4" />
      <text x="150" y="20" textAnchor="middle" fontWeight={600}>ブラウザA</text>
      <text x="650" y="20" textAnchor="middle" fontWeight={600}>ブラウザB</text>

      {/* Offer */}
      <line x1="160" y1="60" x2="640" y2="60" stroke="#4a90e2" markerEnd="url(#arrow)" />
      <text x="400" y="52" textAnchor="middle">SDP Offer（A→B）</text>

      {/* Answer */}
      <line x1="640" y1="100" x2="160" y2="100" stroke="#7ed321" markerEnd="url(#arrow)" />
      <text x="400" y="92" textAnchor="middle">SDP Answer（B→A）</text>

      {/* ICE non-trickle */}
      <rect x="280" y="120" width="240" height="28" rx="6" fill="#9991"></rect>
      <text x="400" y="139" textAnchor="middle" fontSize="12">ICE候補はSDP内で交換（non-trickle）</text>

      {/* Secure channel */}
      <line x1="160" y1="170" x2="640" y2="170" stroke="#555" strokeDasharray="6 4" />
      <text x="400" y="162" textAnchor="middle">DTLS/SRTP（暗号化されたP2Pチャネル）</text>

      {/* DataChannel */}
      <line x1="160" y1="210" x2="640" y2="210" stroke="#9b59b6" markerEnd="url(#arrow)" />
      <line x1="640" y1="210" x2="160" y2="210" stroke="#9b59b6" markerEnd="url(#arrow)" />
      <text x="400" y="202" textAnchor="middle">RTCDataChannel（双方向）</text>

      <defs>
        <marker id="arrow" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto">
          <polygon points="0 0, 8 3, 0 6" fill="currentColor"></polygon>
        </marker>
      </defs>
    </svg>
  );
};
