import React, { useEffect, useState } from "react";
import axios from "axios";
import MovieCard from "../components/MovieCard";

export default function Movies() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [popular, setPopular] = useState([]);

  useEffect(() => {
    const loadPopular = async () => {
      try {
        const titles = [
          "Avengers",
          "Batman",
          "Spider-Man",
          "Frozen",
          "Jurassic",
          "Harry Potter",
          "Black Panther",
          "Iron Man",
          "Inception",
          "Wonder Woman",
        ];

        const responses = await Promise.all(
          titles.map((t) =>
            axios.get(`http://localhost:5000/api/search?query=${encodeURIComponent(t)}`)
          )
        );

       
        const combined = responses.flatMap((r) => r.data.Search || []);
        setPopular(combined);
      } catch (err) {
        console.error("Failed to load popular movies:", err);
      }
    };
    loadPopular();
  }, []);

 
  const search = async (e) => {
    e.preventDefault();
    if (!query) return;
    const res = await axios.get(
      `http://localhost:5000/api/search?query=${encodeURIComponent(query)}`
    );
    setResults(res.data.Search || []);
  };

  return (
    <div>
      <h2>Search Movies</h2>

      <form onSubmit={search} className="d-flex mb-3">
        <input
          className="form-control me-2"
          placeholder="Search any movie..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="btn btn-primary">Search</button>
      </form>

      \
      {results.length > 0 && (
        <>
          <h4>Search Results</h4>
          <div className="row">
            {results.map((m, index) => (
              <div key={`${m.imdbID}-${index}`} className="col-md-3 mb-3">
                <MovieCard movie={m} />
              </div>
            ))}
          </div>
        </>
      )}

      
      {results.length === 0 && (
        <>
          <h4>Popular Movies</h4>
          <div className="row">
            {popular.map((m, index) => (
              <div key={`${m.imdbID}-${index}`} className="col-md-3 mb-3">
                <MovieCard movie={m} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
