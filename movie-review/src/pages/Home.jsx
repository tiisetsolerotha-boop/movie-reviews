import React, { useEffect, useState } from "react";
import axios from "axios";
import MovieCard from "../components/MovieCard";
import { Link } from "react-router-dom";

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    const loadFeatured = async () => {
      const res = await axios.get("http://localhost:5000/api/search?query=Marvel");
      setFeatured(res.data.Search || []);
    };
    loadFeatured();
  }, []);

  return (
    <div className="text-center">
      <h1>🎬 Welcome to Movie Reviews</h1>
      <p>Discover, rate, and review your favorite movies.</p>
      <Link to="/movies" className="btn btn-primary mb-4">Browse All Movies</Link>

      <h3 className="mt-4">Featured Movies</h3>
      <div className="row mt-3">
        {featured.slice(0, 4).map((m) => (
          <div key={m.imdbID} className="col-md-3 mb-3">
            <MovieCard movie={m} />
          </div>
        ))}
      </div>
    </div>
  );
}
