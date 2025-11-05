import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import MovieDetails from "./pages/MovieDetails";
import MyReviews from "./pages/MyReviews";
import About from "./pages/About";
import './App.css'; 

export default function App() {
  return (
    <>
      <Header />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/movies/:id" element={<MovieDetails />} /> 
          <Route path="/my-reviews" element={<MyReviews />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </>
  );
}
