export default function Modal({ isOpen, onClose, children, showCloseButton = true, customModalStyle = {} }) {
  if (!isOpen) return null;

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={{...modalStyle, ...customModalStyle}} onClick={(e) => e.stopPropagation()}>
        {showCloseButton && (
          <button style={closeBtnStyle} onClick={onClose} aria-label="Close">✕</button>
        )}
        {children}
      </div>
    </div>
  );
}


const overlayStyle = {
  position: "fixed",
  inset: 0,
  backgroundColor: "rgba(0,0,0,.6)",
  display: "grid",
  placeItems: "center",
  zIndex: 9999,
  padding: 16,
};

const modalStyle = {
  backgroundColor: "#fff",
  // width: "min(1200px, 96vw)",
  width: "clamp(400px, 80vw, 1200px)",
  height: "min(90vh, 900px)",
  borderRadius: 12,
  overflow: "hidden",
  boxShadow: "0 20px 60px rgba(0,0,0,.35)",
  padding: 0, // важливо
  position: "relative",
};

const closeBtnStyle = {
  position: "absolute",
  top: 10,
  right: 10,
  width: 36,
  height: 36,
  borderRadius: "50%",
  border: "none",
  background: "rgba(0,0,0,.5)",
  color: "#fff",
  cursor: "pointer",
  fontSize: 18,
  lineHeight: 1,
};

