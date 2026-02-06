function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.identity}>
        <a
          href="https://www.linkedin.com/in/somesh-chaudhari-bb97471b6/"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.link}
        >
          <h3
            style={styles.name}
            onMouseEnter={(e) => (e.target.style.color = "#38bdf8")}
            onMouseLeave={(e) => (e.target.style.color = "#f8fafc")}
          >
            Somesh Chaudhari
          </h3>
        </a>

        <div style={styles.line} />
      </div>

      <div style={styles.contact}>
        <a href="tel:+919145223212" style={styles.contactItem}>
          📞 +91 91452 23212
        </a>

        <a
          href="mailto:chaudharisomesh127@gmail.com"
          style={styles.contactItem}
        >
          ✉️ chaudharisomesh127@gmail.com
        </a>
      </div>

      <p style={styles.copy}>
        © {new Date().getFullYear()} Smart Expense & Fraud Analyzer
      </p>
    </footer>
  );
}

const styles = {
  footer: {
    background: "linear-gradient(180deg, #020617, #020617)",
    borderTop: "1px solid #1e293b",
    padding: "36px 16px",
    textAlign: "center",
    fontFamily: "Inter, system-ui, sans-serif",
  },

  identity: {
    marginBottom: "14px",
  },

  link: {
    textDecoration: "none",
  },

  name: {
    color: "#f8fafc",
    fontSize: "18px",
    fontWeight: "600",
    letterSpacing: "0.5px",
    marginBottom: "6px",
    cursor: "pointer",
    transition: "color 0.3s ease",
  },

  line: {
    width: "60px",
    height: "2px",
    margin: "0 auto",
    background: "linear-gradient(90deg, #38bdf8, #2563eb)",
    borderRadius: "10px",
  },

  contact: {
    display: "flex",
    justifyContent: "center",
    gap: "24px",
    flexWrap: "wrap",
    marginTop: "16px",
    marginBottom: "14px",
  },

  contactItem: {
    color: "#38bdf8",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "500",
  },

  copy: {
    color: "#64748b",
    fontSize: "12px",
    marginTop: "10px",
  },
};

export default Footer;
