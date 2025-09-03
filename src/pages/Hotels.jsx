import { useEffect, useState } from "react";
import api from "../api/client";
import Spinner from "../components/Spinner";
import { Link } from "react-router-dom";

export default function Hotels() {
  const [hotels, setHotels] = useState(null);
  const [q, setQ] = useState("");

  // ✅ deluxe hotel images
  const hotelImages = [
    "https://images.unsplash.com/photo-1668480441891-3744c25337a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=735&q=80",
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1711743266323-5badf42d4797?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  ];

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/Hotels");
        const hotelsArray = res.data.data;

        // ✅ inject images one by one
        const withImg = hotelsArray.map((h, i) => ({
          ...h,
          imageUrl: h.imageUrl || hotelImages[i % hotelImages.length],
        }));

        setHotels(withImg);
      } catch (err) {
        console.error("Failed to fetch hotels", err);
      }
    })();
  }, []);

  if (!hotels) return <Spinner />;

  const filtered = q
    ? hotels.filter((h) =>
        (h.name + " " + (h.city || "") + " " + (h.country || ""))
          .toLowerCase()
          .includes(q.toLowerCase())
      )
    : hotels;

  return (
    <div className="grid" style={{ gap: "1.2rem", marginTop: "1.2rem" }}>
      <div className="card" style={{ padding: "1rem" }}>
        <input
          className="input"
          placeholder="Search by name/city/country…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      <div className="grid cols-3">
        {filtered.map((h) => (
          <div key={h.id} className="card">
            <img
              src={h.imageUrl}
              alt={h.name}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
            />
            <div className="card-body">
              <h3 style={{ margin: "0 0 .25rem" }}>{h.name}</h3>
              <div className="subtitle" style={{ marginBottom: ".4rem" }}>
                {h.city}, {h.country}
              </div>
              <p style={{ minHeight: "2.2em", color: "#334155" }}>
                {h.address}
              </p>
              <Link className="btn" to={`/hotels/${h.id}`}>
                View Rooms
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
