export default function ErrorMessage({ message }) {
  return (
    <p style={{ textAlign: "center", color: "red", marginTop: "20px" }}>
      {message}
    </p>
  );
}
