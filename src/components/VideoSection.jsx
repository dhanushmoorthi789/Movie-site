import { useState } from "react";

export default function VideoSection() {
  const videos = [
    { title: "The Dark Knight", id: "EXeTwQWrcwY" },
    { title: "Avengers Endgame", id: "TcMBFSGVi1c" },
    { title: "Infinity War", id: "6ZfuNTqbHE8" },
    { title: "Interstellar", id: "zSWdZVtXT7E" },
    { title: "Joker", id: "zAGVQLHvwOY" },
    { title: "Spider-Man No Way Home", id: "JfVOs4VSpmA" },
    { title: "Avatar 2", id: "d9MyW72ELq0" },
    { title: "John Wick 4", id: "qEVUtrk8_B4" },
    { title: "Predator: Badlands", id: "43R9l7EkJwE" },
  ];

  const [hoveredVideo, setHoveredVideo] = useState(null);

  return (
    <div style={{ marginTop: "30px", textAlign: "center" }}>
      <h2 style={{ marginBottom: "20px" }}>🔥 Trending Movie Trailers</h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          flexWrap: "wrap",

        }}
      >
        {videos.map((video) => (
          <div
            key={video.id}
            style={{
              width: "450px",
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0px 4px 12px rgba(62, 60, 60, 0.3)",
              background: "#111",
              cursor: "pointer",
              transition: "0.3s",

              display: "flex",
              flexDirection: "column",
              alignItems: "center",

            }}
            onMouseEnter={() => setHoveredVideo(video.id)}
            onMouseLeave={() => setHoveredVideo(null)}
          >
            <iframe
              width="450"
              height="250"
              src={
                hoveredVideo === video.id
                  ? `https://www.youtube.com/embed/${video.id}?autoplay=1&mute=1`
                  : `https://www.youtube.com/embed/${video.id}?autoplay=0&mute=1`
              }
              title={video.title}
              frameBorder="0"
              allow="autoplay; encrypted-media"
            //   allowFullScreen
            ></iframe>

            <p
              style={{

                margin: "0px",
                padding: "10px",
                color: "white",
                fontWeight: "bold",
                textAlign: "center",
                width: "100%",
              }}
            >
              {video.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

