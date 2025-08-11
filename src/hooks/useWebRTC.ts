import { useCallback, useEffect, useRef, useState } from "react";

type LogFn = (...args: unknown[]) => void;

export function useWebRTC(log: LogFn) {
  const pcRef = useRef<RTCPeerConnection | null>(null);
  const dcRef = useRef<RTCDataChannel | null>(null);

  const [connected, setConnected] = useState(false);
  const [localSDP, setLocalSDP] = useState("");
  const [canCreateAnswer, setCanCreateAnswer] = useState(false);
  const [inbox, setInbox] = useState<string>("");

  const servers: RTCConfiguration = {
    iceServers: [{ urls: "stun:stun.l.google.com:19302" }]
  };

  const appendInbox = useCallback((line: string) => {
    setInbox(prev => prev + line + "\n");
  }, []);

  const reset = useCallback(() => {
    try { dcRef.current?.close(); } catch {}
    try { pcRef.current?.close(); } catch {}
    dcRef.current = null;
    pcRef.current = null;
    setConnected(false);
    setLocalSDP("");
    setCanCreateAnswer(false);
    setInbox("");
    init();
  }, []);

  const init = useCallback(() => {
    const pc = new RTCPeerConnection(servers);
    pcRef.current = pc;

    pc.addEventListener("connectionstatechange", () => {
      log("connectionstate:", pc.connectionState);
      setConnected(pc.connectionState === "connected");
    });

    pc.addEventListener("iceconnectionstatechange", () => {
      log("iceconnectionstate:", pc.iceConnectionState);
    });

    pc.addEventListener("datachannel", (ev) => {
      log("ondatachannel:", ev.channel.label);
      attachDataChannel(ev.channel);
    });

    // 送信側（Offer作成側）でも最初に作っておく
    const dc = pc.createDataChannel("chat");
    attachDataChannel(dc);
  }, [log]);

  function attachDataChannel(channel: RTCDataChannel) {
    dcRef.current = channel;

    channel.addEventListener("open", () => {
      log("datachannel open");
    });
    channel.addEventListener("close", () => {
      log("datachannel close");
    });
    channel.addEventListener("message", (ev) => {
      appendInbox(`Peer: ${ev.data}`);
    });
  }

  async function waitForIceGatheringComplete(pc: RTCPeerConnection) {
    if (pc.iceGatheringState === "complete") return;
    await new Promise<void>((resolve) => {
      const onState = () => {
        if (pc.iceGatheringState === "complete") {
          pc.removeEventListener("icegatheringstatechange", onState);
          resolve();
        }
      };
      pc.addEventListener("icegatheringstatechange", onState);
      pc.addEventListener("icecandidate", (e) => {
        if (!e.candidate) resolve();
      });
    });
  }

  const createOffer = useCallback(async () => {
    const pc = pcRef.current!;
    const offer = await pc.createOffer({ offerToReceiveAudio: false, offerToReceiveVideo: false });
    await pc.setLocalDescription(offer);
    log("Offer作成、ICE収集中…");
    await waitForIceGatheringComplete(pc);
    setLocalSDP(JSON.stringify(pc.localDescription));
    setCanCreateAnswer(false);
    log("Offer SDP準備完了");
  }, [log]);

  const setRemote = useCallback(async (remoteText: string) => {
    const pc = pcRef.current!;
    const desc = JSON.parse(remoteText) as RTCSessionDescriptionInit;
    await pc.setRemoteDescription(desc);
    log("相手SDPを適用:", desc.type);
    setCanCreateAnswer(desc.type === "offer");
  }, [log]);

  const createAnswer = useCallback(async () => {
    const pc = pcRef.current!;
    const answer = await pc.createAnswer();
    await pc.setLocalDescription(answer);
    log("Answer作成、ICE収集中…");
    await waitForIceGatheringComplete(pc);
    setLocalSDP(JSON.stringify(pc.localDescription));
    log("Answer SDP準備完了");
  }, [log]);

  const sendMessage = useCallback((text: string) => {
    if (dcRef.current?.readyState === "open") {
      dcRef.current.send(text);
      appendInbox(`Me  : ${text}`);
    }
  }, [appendInbox]);

  useEffect(() => {
    init();
    return () => {
      try { dcRef.current?.close(); } catch {}
      try { pcRef.current?.close(); } catch {}
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    connected,
    localSDP,
    canCreateAnswer,
    inbox,
    createOffer,
    setRemote,
    createAnswer,
    reset,
    sendMessage
  };
}
