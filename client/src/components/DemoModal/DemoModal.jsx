import { useState } from "react";
import "./DemoModal.css";

function DemoModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button className="primary-btn" onClick={() => setOpen(true)}>
        Watch Demo
      </button>

      {open && (
        <div className="modal-overlay" onClick={() => setOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <iframe
              width="100%"
              height="400"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Demo"
              frameBorder="0"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </>
  );
}

export default DemoModal;