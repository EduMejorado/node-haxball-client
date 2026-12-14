import { forwardRef, useState } from "react";

const SensitiveInput = forwardRef(function SensitiveInput({ multiline = false, className = "", ...props }, ref) {
  const [revealed, setRevealed] = useState(false);
  const fieldClassName = `${className}${multiline && !revealed ? " sensitive-input__field--masked" : ""}`.trim();
  const fieldProps = { ...props, ref, className: fieldClassName };

  return <span className="sensitive-input">
    {multiline
      ? <textarea {...fieldProps} />
      : <input {...fieldProps} type={revealed ? "text" : "password"} />}
    <button
      type="button"
      className="sensitive-input__toggle"
      aria-label={revealed ? "Hide sensitive value" : "Show sensitive value"}
      aria-pressed={revealed}
      title={revealed ? "Hide" : "Show"}
      onClick={() => setRevealed((current) => !current)}
    >{revealed ? "Hide" : "Show"}</button>
  </span>;
});

export default SensitiveInput;
