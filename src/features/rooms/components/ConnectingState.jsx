import { useNavigate } from "react-router-dom"
import { t, useT } from "../../../i18n/index.js";

// title, messages and cancelLabel are already translated by the caller; connInfo is the
// comma-separated connection log, translated here line by line.
export default function ConnectingState({ title, connInfo, messages, cancelLabel, cancel, onCancel }) {
    useT();
    const navigate = useNavigate();
    const connectionMessages = messages ?? connInfo?.split(',').map((info) => t(info)) ?? [];
    const cancelFunc = () => {
        if (onCancel) {
            onCancel();
            return;
        }
        cancel?.();
        navigate('/RoomList');
        window.API.Callback.remove("Wheel");
    }

    return <div className={`connecting-view`}>
      <div className="dialog">
        <h1>{title ?? t("Connecting")}</h1>
        <div className={`connecting-view-log`}>
          {connectionMessages.map((info, index) =>
            <p key={index}>{info}</p>
          )}
        </div>
        <button onClick={cancelFunc}>{cancelLabel ?? t("Cancel")}</button>
      </div>
    </div>
}
