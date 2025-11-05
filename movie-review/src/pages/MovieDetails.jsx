import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import ReviewForm from "../components/ReviewForm";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        // Fetch movie details from backend
        const movieRes = await axios.get(`http://localhost:5000/api/movie?id=${id}`);
        setMovie(movieRes.data);

        // Fetch reviews from Firestore
        const q = query(collection(db, "reviews"), where("movieId", "==", id));
        const snap = await getDocs(q);
        const reviewList = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setReviews(reviewList);
      } catch (err) {
        console.error("Failed to load movie details:", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  if (loading) return <p className="text-center mt-5">Loading...</p>;

  if (!movie || movie.Response === "False") {
    return <p className="text-center mt-5 text-danger">Movie not found.</p>;
  }

  return (
    <div className="container">
      {/* Back button */}
      <button className="btn btn-secondary mt-3 mb-4" onClick={() => navigate(-1)}>
        ← Back to Movies
      </button>

      <div className="row">
        <div className="col-md-4">
          <img
            src={movie.Poster && movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x420?text=No+Image"}
            alt={movie.Title}
            className="img-fluid rounded shadow-sm"
          />
        </div>

        <div className="col-md-8">
          <h2>{movie.Title} ({movie.Year})</h2>
          <p><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>Director:</strong> {movie.Director}</p>
          <p><strong>Actors:</strong> {movie.Actors}</p>
          <p><strong>Plot:</strong> {movie.Plot}</p>

          <h4 className="mt-4">Reviews</h4>
          {reviews.length === 0 ? (
            <p>No reviews yet. Be the first to write one!</p>
          ) : (
            reviews.map((r) => (
              <div key={r.id} className="card mb-2">
                <div className="card-body">
                  <strong>{r.author}</strong> — {r.rating}/5
                  <p>{r.text}</p>
                </div>
              </div>
            ))
          )}

          <ReviewForm movieId={id} />
        </div>
      </div>
    </div>
  );
}
