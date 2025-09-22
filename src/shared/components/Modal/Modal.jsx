export default function Modal({ isOpen, onClose, children, showCloseButton = true }) {
  if (!isOpen) return null;

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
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
  width: "min(1200px, 96vw)",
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

// export default function Modal({ isOpen, onClose, children }) {
//   if (!isOpen) return null;

//   return (
//     <div style={overlayStyle} onClick={onClose}>
//       <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
//         {children}
//       </div>
//     </div>
//   );
// }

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
//   width: "min(1200px, 96vw)",
//   height: "min(88vh, 900px)",
//   borderRadius: 12,
//   overflow: "hidden",
//   boxShadow: "0 20px 60px rgba(0,0,0,.35)",
//   padding: 0,               
// };

// // Modal.jsx
// export default function Modal({ isOpen, onClose, children }) {
//   if (!isOpen) return null;

//   return (
//     <div style={overlayStyle} onClick={onClose}>
//       <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
//         {children}
//         {/* якщо OK-кнопка не потрібна — можеш прибрати її зовсім */}
//         {/* <button onClick={onClose} style={buttonStyle}>OK</button> */}
//       </div>
//     </div>
//   );
// }

// const overlayStyle = {
//   position: "fixed",
//   inset: 0,
//   backgroundColor: "rgba(0,0,0,.6)",
//   display: "grid",
//   placeItems: "center",
//   zIndex: 9999,
// };

// const modalStyle = {
//   backgroundColor: "#fff",
//   borderRadius: "14px",
//   boxShadow: "0 20px 60px rgba(0,0,0,.35)",
//   /* ГОЛОВНЕ: велика модалка, без падінга, даємо дітям керувати лейаутом */
//   width: "min(1100px, 95vw)",
//   height: "min(90vh, 900px)",
//   padding: 0,
//   overflow: "hidden",
// };


// export default function Modal({ isOpen, onClose, children }) {
//   if (!isOpen) return null;

//   return (
//     <div style={overlayStyle} onClick={onClose}>
//       <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
//         {children}
//         <button onClick={onClose} style={buttonStyle}>OK</button>
//       </div>
//     </div>
//   );
// }

// const overlayStyle = {
//   position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh",
//   backgroundColor: "rgba(0, 0, 0, 0.5)", display: "flex",
//   justifyContent: "center", alignItems: "center", zIndex: 9999
// };

// const modalStyle = {
//   backgroundColor: "#fff", padding: "2rem", borderRadius: "8px",
//   textAlign: "center", maxWidth: "500px", boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
// };

// const buttonStyle = {
//   marginTop: "1rem", padding: "10px 16px", backgroundColor: "#007bff",
//   color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer"
// };
