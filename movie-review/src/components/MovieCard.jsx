import React from 'react'
import { Link } from 'react-router-dom'

export default function MovieCard({ movie }){
  return (
    <div className="card h-100">
     <img
  src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x420?text=No+Image"}
  alt={movie.Title}
  className="card-img-top"
/>

        <div className="card-body d-flex flex-column">
        <h5>{movie.Title}</h5>
        <p>{movie.Year}</p>
        <Link to={`/movies/${movie.imdbID}`} className="mt-auto btn btn-outline-primary">Details</Link>
      </div>
    </div>
  )
}
