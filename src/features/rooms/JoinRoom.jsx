import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import useRoomJoin from "../../hooks/useRoomJoin.jsx";
import Game from "../game/Game.jsx";
import ConnectingState from "./components/ConnectingState.jsx";
import ErrorConnection from "./components/ErrorConnection.jsx";
import Popup from "../../components/Popup.jsx";
import InputDialog from "../../components/InputDialog.jsx";
import Recaptcha from "./Recaptcha.jsx";
import { usePlayerData } from "../../hooks/usePlayerData.jsx";

const roomJoinText = {
  english: { connectingTo: "Connecting to", waitingForSlot: "Waiting for an open slot...", retryingIn: "Retrying in", seconds: "seconds", cancel: "Cancel", room: "room" },
  spanish: { connectingTo: "Conectando a", waitingForSlot: "Esperando un cupo...", retryingIn: "Reintentando en", seconds: "segundos", cancel: "Cancelar", room: "sala" },
  portuguese: { connectingTo: "Conectando a", waitingForSlot: "Aguardando uma vaga...", retryingIn: "Tentando novamente em", seconds: "segundos", cancel: "Cancelar", room: "sala" },
  turkish: { connectingTo: "Bağlanılıyor:", waitingForSlot: "Boş bir yer bekleniyor...", retryingIn: "Yeniden denemeye", seconds: "saniye", cancel: "İptal", room: "oda" },
};

export default function JoinRoom() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { player } = usePlayerData();
  const [joined, setJoined] = useState(false);
  const [cancel, setCancel] = useState(null);
  const [disconnectedMessage, setDisconnectedMessage] = useState(null);
  const [waitingForSlot, setWaitingForSlot] = useState(false);
  const [retryAt, setRetryAt] = useState(null);
  const [retrySeconds, setRetrySeconds] = useState(0);
  const [popup, setPopup] = useState(null);
  const cancelRef = useRef(null);
  const retryTimerRef = useRef(null);
  const attemptJoinRef = useRef(null);
  const autoJoinRef = useRef(Boolean(location.state?.autoJoin));
  const { roomRef, initialChatRowsRef, loading, connInfo, joinRoom } = useRoomJoin();
  const text = roomJoinText[player.language] ?? roomJoinText.english;
  const roomName = location.state?.roomName || `${text.room} ${id}`;

  const closePopup = useCallback(() => {
    setPopup(null);
  }, []);

  const clearAutoJoinTimer = useCallback(() => {
    if (retryTimerRef.current) {
      clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
  }, []);

  const stopAutoJoin = useCallback(() => {
    autoJoinRef.current = false;
    clearAutoJoinTimer();
    setRetryAt(null);
  }, [clearAutoJoinTimer]);

  useEffect(() => {
    if (!retryAt) {
      setRetrySeconds(0);
      return undefined;
    }

    const updateRetrySeconds = () => {
      setRetrySeconds(Math.max(0, Math.ceil((retryAt - Date.now()) / 1000)));
    };
    updateRetrySeconds();
    const timer = setInterval(updateRetrySeconds, 250);
    return () => clearInterval(timer);
  }, [retryAt]);

  /** Shows a styled password dialog, returns a Promise<string|null> */
  const askPassword = useCallback(() => {
    return new Promise((resolve) => {
      setPopup({
        component: InputDialog,
        props: {
          title: "Incorrect password",
          message: "The room requires a password. Please try again:",
          placeholder: "Enter password…",
          inputType: "password",
          submitText: "Retry",
          cancelText: "Back",
          onSubmit: (value) => {
            closePopup();
            resolve(value);
          },
          onCancel: () => {
            closePopup();
            resolve(null);
          },
        },
      });
    });
  }, [closePopup]);

  const scheduleAutoJoin = useCallback((roomId, password, delay = 0) => {
    if (!autoJoinRef.current || !roomId) return;

    clearAutoJoinTimer();
    setRetryAt(delay > 0 ? Date.now() + delay : null);
    retryTimerRef.current = setTimeout(async () => {
      retryTimerRef.current = null;
      setRetryAt(null);
      if (!autoJoinRef.current || !roomId) return;

      try {
        const roomList = await window.API.Utils.getRoomList?.() ?? [];
        const room = roomList.find((entry) => entry.id === roomId);
        const players = Number(room?.data?.players ?? 0);
        const maxPlayers = Number(room?.data?.maxPlayers ?? 0);

        if (!room || !maxPlayers || players >= maxPlayers) {
          setWaitingForSlot(true);
          scheduleAutoJoin(roomId, password, 10_000);
          return;
        }

        setWaitingForSlot(false);
        attemptJoinRef.current?.(roomId, password, null);
      } catch {
        setWaitingForSlot(true);
        scheduleAutoJoin(roomId, password, 10_000);
      }
    }, delay);
  }, [clearAutoJoinTimer]);

  const isRoomFullError = useCallback((err) => {
    const roomFullCode = window.API?.Errors?.ErrorCodes?.RoomFull;
    return (roomFullCode !== undefined && err?.code === roomFullCode)
      || /room\s*(is)?\s*full|sala\s*(está)?\s*llena/i.test(String(err));
  }, []);

  /** Core join logic – can be called recursively on password failure */
  const attemptJoin = useCallback((roomId, password, recaptchaVal) => {
    // ensure any previous pending join is cancelled before attempting a fresh join
    cancelRef.current?.();
    cancelRef.current = null;
    setCancel(null);
    setDisconnectedMessage(null);
    setWaitingForSlot(false);
    setRetryAt(null);

    joinRoom({
      id: roomId,
      password,
      recaptchaVal,
      recaptchaFn: () => {
        setPopup({
          component: Recaptcha,
          props: {
            roomData: { roomId },
            onSuccess: (token) => {
              closePopup();
              // cancel any stale join and retry with the token
              cancelRef.current?.();
              attemptJoin(roomId, password, token);
            },
          },
        });
      },
      onOpen: () => {
        stopAutoJoin();
        setWaitingForSlot(false);
        setJoined(true)
      },
      onClose: async (err) => {
        const msg = err?.toString?.() ?? String(err);
        const isPasswordError =
          /password/i.test(msg) || /wrong/i.test(msg) || /incorrect/i.test(msg);

        if (isPasswordError) {
          const newPassword = await askPassword();
          if (newPassword === null) {
            stopAutoJoin();
            navigate("/RoomList");
            return;
          }
          attemptJoin(roomId, newPassword, null);
        } else if (autoJoinRef.current && isRoomFullError(err)) {
          setWaitingForSlot(true);
          scheduleAutoJoin(roomId, password || null, 10_000);
        } else {
          setDisconnectedMessage(msg);
        }
      },
      onError: (err) => {
        const msg = err?.toString?.() ?? String(err);
        if (autoJoinRef.current && isRoomFullError(err)) {
          setWaitingForSlot(true);
          scheduleAutoJoin(roomId, password || null, 10_000);
        } else {
          setDisconnectedMessage(msg);
        }
      },
    }).then((cancelFn) => {
      // store cancel function both in state and ref for consistent cleanup
      setCancel(() => cancelFn);
      cancelRef.current = cancelFn;
    });
  }, [joinRoom, askPassword, navigate, closePopup, scheduleAutoJoin, stopAutoJoin, isRoomFullError]);

  attemptJoinRef.current = attemptJoin;

  // cleanup pending join on unmount
  useEffect(() => {
    return () => {
      stopAutoJoin();
      try { cancelRef.current?.(); } catch { return undefined; }
    };
  }, [stopAutoJoin]);

  useEffect(() => {
    if (!id) return;

    const password = location.state?.password || null;
    const shouldAutoJoin = Boolean(location.state?.autoJoin);
    autoJoinRef.current = shouldAutoJoin;

    if (shouldAutoJoin) {
      scheduleAutoJoin(id, password);
      return;
    }

    attemptJoin(id, password, null);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const popupModal = (
    <Popup
      PopupComponent={popup?.component}
      popupComponentProps={popup?.props}
      closePopup={closePopup}
    />
  );

  // Use early returns (same pattern as original) so only one view shows at a time
  const waitingMessages = retrySeconds > 0
    ? [text.waitingForSlot, `${text.retryingIn} ${retrySeconds} ${text.seconds}...`]
    : [text.waitingForSlot];

  if ((loading && !joined && !disconnectedMessage) || waitingForSlot) return (<>{popupModal}<ConnectingState title={`${text.connectingTo} ${roomName}`} cancel={cancel} cancelLabel={text.cancel} onCancel={() => { stopAutoJoin(); setWaitingForSlot(false); cancel?.(); navigate('/RoomList'); window.API.Callback.remove("Wheel"); }} connInfo={connInfo} messages={waitingForSlot ? waitingMessages : undefined} /></>);
  if (disconnectedMessage) return (<>{popupModal}<ErrorConnection message={disconnectedMessage} /></>);
  if (joined) return <>{popupModal}<Game roomRef={roomRef} initialChatRowsRef={initialChatRowsRef} /></>;

  // Still loading but no connInfo yet, or password popup is showing
  return popupModal;
}
