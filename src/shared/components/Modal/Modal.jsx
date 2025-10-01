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

// const overlayStyle = {
//   position: "fixed",
//   inset: 0,
//   backgroundColor: "rgba(0,0,0,.6)",
//   display: "grid",
//   placeItems: "center",
//   zIndex: 9999,
//   padding: 16,
// };

// const modalStyle = {
//   backgroundColor: "#fff",
//   /* ❗ ключове — даємо контенту керувати розміром */
//   width: "auto",
//   height: "auto",
//   display: "inline-block",

//   /* обмеження зверху, щоб не вилізло за екран */
//   maxWidth: "min(96vw, 420px)",   // було 1200px → ставимо компактну стелю
//   maxHeight: "min(80dvh, 640px)", // замість height: ... → тільки maxHeight

//   overflow: "auto",       // прокрутка, якщо контент раптом завеликий
//   borderRadius: 12,
//   boxShadow: "0 20px 60px rgba(0,0,0,.35)",
//   padding: 0,
//   position: "relative",
// };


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

