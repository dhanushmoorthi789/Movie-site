import "../styles/Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p>🎬 MovieHub © {new Date().getFullYear()} | Powered by OMDb API</p>
    </footer>
  );
}
