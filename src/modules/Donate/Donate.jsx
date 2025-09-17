import { loadStripe } from "@stripe/stripe-js";
import axios from "axios";

const { VITE_STRIPE_PUBLISH_KEY, VITE_API_URL } = import.meta.env;

const backendInstanse = axios.create({
    baseURL: VITE_API_URL,
});

const Donate = () => {
    const handleDonate = async () => {
        try {
            const stripe = await loadStripe(VITE_STRIPE_PUBLISH_KEY);
            const { data: paymentSession } = await backendInstanse.post(
                "/payment/payment-session",
                {
                    name: "Donate",
                    price: 5,
                }
            );
            console.log(paymentSession);
            const result = await stripe.redirectToCheckout({
                sessionId: paymentSession.id,
            });
            console.log(result);
        } catch (error) {
            console.log(error);
        }
    };

   return (
  <div style={styles.wrapperDonate}>
    {/* декоративні «плями» */}
    <div style={styles.blobA} aria-hidden />
    <div style={styles.blobB} aria-hidden />

    <div style={styles.card}>
      <div style={styles.badge}>🎒 Education Fund</div>

      <p style={styles.subtitle}>
        Help more people get access to education. Your support matters.
      </p>

      {/* швидкі суми (необов'язково) */}
      <div style={styles.chips}>
        {["€5", "€10", "€25", "€50"].map((v) => (
          <button key={v} type="button" style={styles.chip}>
            {v}
          </button>
        ))}
      </div>

      <button onClick={handleDonate} style={styles.button}>
        🎓 Donate for Education
      </button>

      <div style={styles.meta}>
        <span aria-hidden>🔒</span> Secure payment powered by Stripe
      </div>
    </div>
  </div>
);
};

export default Donate;

const styles = {
  /* фон сторінки */
  wrapperDonate: {
    position: "relative",
    height: "100vh",
    display: "grid",
    placeItems: "center",
    padding: 24,
    background:
      "radial-gradient(1000px 600px at 10% -10%, #f2f7ff 0%, #ffffff 55%)",
    overflow: "hidden",
    fontFamily:
      '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif',
  },

  /* декоративні «плями» */
  blobA: {
    position: "absolute",
    width: 420,
    height: 420,
    left: -120,
    top: -140,
    background:
      "radial-gradient(circle at 30% 30%, rgba(0,149,246,.25), transparent 60%)",
    filter: "blur(30px)",
    pointerEvents: "none",
  },
  blobB: {
    position: "absolute",
    width: 460,
    height: 460,
    right: -160,
    bottom: -160,
    background:
      "radial-gradient(circle at 70% 70%, rgba(99,102,241,.18), transparent 60%)",
    filter: "blur(35px)",
    pointerEvents: "none",
  },

  /* картка */
  card: {
    position: "relative",
    width: 420,
    maxWidth: "100%",
    background: "rgba(255,255,255,.9)",
    border: "1px solid #e6e6e6",
    borderRadius: 16,
    padding: 24,
    boxShadow: "0 12px 32px rgba(0,0,0,.08)",
    backdropFilter: "saturate(1.1) blur(2px)",
    textAlign: "center",
  },

  badge: {
    display: "inline-block",
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: ".02em",
    textTransform: "uppercase",
    color: "#2563eb",
    background: "#eef2ff",
    border: "1px solid #e0e7ff",
    padding: "6px 10px",
    borderRadius: 999,
    marginBottom: 12,
  },

  subtitle: {
    color: "#4b5563",
    fontSize: 19,
    margin: "8px 0 16px",
    lineHeight: 1.5,
  },

  /* суми донату */
  chips: {
    display: "flex",
    gap: 8,
    justifyContent: "center",
    flexWrap: "wrap",
    marginBottom: 14,
  },
  chip: {
    border: "1px solid #e5e7eb",
    background: "#f9fafb",
    padding: "8px 12px",
    borderRadius: 999,
    fontSize: 18,
    fontWeight: 600,
    cursor: "pointer",
    transition: "transform .05s ease, filter .15s ease",
  },

  /* основна кнопка */
  button: {
    width: "100%",
    backgroundColor: "#0095f6", // insta blue
    color: "#fff",
    border: "none",
    borderRadius: 10,
    padding: "14px 18px",
    fontWeight: 700,
    fontSize: 18,
    cursor: "pointer",
    boxShadow: "0 10px 22px rgba(0,149,246,.28)",
    transition: "transform .05s ease, filter .15s ease",
  },

  meta: {
    marginTop: 10,
    color: "#6b7280",
    fontSize: 18,
    display: "flex",
    gap: 6,
    alignItems: "center",
    justifyContent: "center",
  },
};


