import { useState, useEffect } from "react";
import "../css/Toast.css";

function Toast({ message, onClose }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 300); // wait for fade-out animation to finish
    }, 2000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`toast ${visible ? "show" : "hide"}`}>
      {message}
    </div>
  );
}

export default Toast;