export default function SearchBar({ query, setQuery }) {
  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <input
        type="text"
        placeholder="Search Movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          padding: "12px",
          width: "60%",
          borderRadius: "8px",
          border: "1px solid gray",
        }}
      />
    </div>
  );
}
