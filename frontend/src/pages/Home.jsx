import { useEffect, useState } from "react";
import API from "../api";
import PinCard from "../components/PinCard";

const CATEGORIES = [
  "All", "Aesthetic", "Nature", "Anime", "Minimal", "Dark", "Pink", "4K"
];

export default function Home({ searchText }) {
  const [images, setImages] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  async function loadImages() {
    try {
      setLoading(true);
      const { data } = await API.get("/images");
      setImages(data);
      setFiltered(data);
      setLoading(false);
    } catch (err) {
      console.error("Error Loading Images:", err);
    }
  }

  useEffect(() => {
    loadImages();
  }, []);

  // Search + category filtering
  useEffect(() => {
    if (!images) return;

    let results = images;

    if (searchText.trim() !== "") {
      results = results.filter((img) =>
        (img.title || "").toLowerCase().includes(searchText.toLowerCase())
      );
    }

    if (category !== "All") {
      results = results.filter((img) =>
        (img.title || "").toLowerCase().includes(category.toLowerCase())
      );
    }

    setFiltered(results);
  }, [searchText, category, images]);

  return (
    <div className="container">

      {/* Category tags */}
      <div className="category-container">
        {CATEGORIES.map((cat) => (
          <div
            key={cat}
            className={`category-btn ${category === cat ? "active" : ""}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </div>
        ))}
      </div>

      {/* Masonry Grid */}
      <div className="masonry">
        {filtered.map((img) => (
          <PinCard key={img.id} img={img} />
        ))}
      </div>
    </div>
  );
}
