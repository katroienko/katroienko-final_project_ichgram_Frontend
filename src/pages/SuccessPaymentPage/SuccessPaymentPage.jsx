import { Link } from "react-router-dom";

function SuccessPaymentPage() {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🎉 Thank You for Your Support!</h1>
        <p style={styles.text}>
          Your donation makes a real difference and helps us continue learning and growing 💡
        </p>
        <Link to="/" style={styles.button}>
          ⬅️ Back to Home
        </Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%)",
    padding: "20px",
  },
  card: {
    background: "white",
    borderRadius: "20px",
    padding: "40px",
    maxWidth: "500px",
    width: "100%",
    textAlign: "center",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
  },
  title: {
    fontSize: "2rem",
    marginBottom: "20px",
    color: "#333",
  },
  text: {
    fontSize: "1.2rem",
    marginBottom: "30px",
    color: "#555",
  },
  button: {
    display: "inline-block",
    padding: "12px 24px",
    background: "linear-gradient(90deg, #667eea, #764ba2)",
    color: "white",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
    transition: "0.3s",
  },
};

export default SuccessPaymentPage;
