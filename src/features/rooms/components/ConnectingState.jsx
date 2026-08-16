import { useNavigate } from "react-router-dom"

export default function ConnectingState({ title = "Connecting", connInfo, messages, cancelLabel = "Cancel", cancel, onCancel }) {
    const navigate = useNavigate();
    const connectionMessages = messages ?? connInfo?.split(',') ?? [];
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
          <h1>{title}</h1>
          <div className={`connecting-view-log`}>
          {connectionMessages.map((info, index) =>
            <p key={index}>{info}</p>
          )}
        </div>
        <button onClick={cancelFunc}>{cancelLabel}</button>
      </div>
    </div>
}
