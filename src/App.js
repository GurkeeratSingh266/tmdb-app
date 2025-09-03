import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import TopRated from "./pages/TopRated";
import Upcoming from "./pages/Upcoming";
import MovieDetail from "./pages/MovieDetail";
import Navbar from "./components/Navbar";
import SearchResults from "./pages/SearchResults";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/search" element={<SearchResults />} />

        <Route path="/" element={<Home />} />
        <Route path="/popular" element={<Home />} />
        <Route path="/top-rated" element={<TopRated />} />
        <Route path="/upcoming" element={<Upcoming />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
      </Routes>
    </>
  );
}
