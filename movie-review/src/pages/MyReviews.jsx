import React, { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

export default function ReviewForm({ movieId }) {
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await addDoc(collection(db, "reviews"), {
        movieId,
        text,
        rating: Number(rating),
        author: "Student", // you can later use real user auth
        createdAt: serverTimestamp(),
      });

      setText("");
      setRating(5);
      setMessage("✅ Review submitted successfully!");
    } catch (err) {
      console.error("Error adding review:", err);
      setMessage(`❌ Failed to submit review: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-3">
      <h5>Add Your Review</h5>

      <div className="mb-2">
        <label className="form-label">Rating</label>
        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="form-select"
        >
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-2">
        <label className="form-label">Review</label>
        <textarea
          className="form-control"
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
        />
      </div>

      <button className="btn btn-primary" disabled={loading}>
        {loading ? "Submitting..." : "Submit Review"}
      </button>

      {message && <p className="mt-2">{message}</p>}
    </form>
  );
}
