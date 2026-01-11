"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import Link from "next/link";

export default function MoviesExplorer() {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [selectedGenre, setSelectedGenre] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [sortBy, setSortBy] = useState("popularity.desc");

  const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/genre/movie/list?api_key=${apiKey}`)
      .then((res) => res.json())
      .then((data) => setGenres(data.genres));
  }, []);

  useEffect(() => {
    const fetchFilteredMovies = async () => {
      setIsLoading(true);
      const url = `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=${selectedGenre}&primary_release_year=${selectedYear}&sort_by=${sortBy}`;

      const res = await fetch(url);
      const data = await res.json();
      setMovies(data.results);
      setIsLoading(false);
    };

    fetchFilteredMovies();
  }, [selectedGenre, selectedYear, sortBy]); 

  return (
    <section className="py-20 bg-black min-h-screen px-4 md:px-10 lg:px-36">
      <div className="flex flex-wrap items-center gap-4 mb-12 bg-zinc-900/50 p-6 rounded-2xl border border-white/5 shadow-xl">
        <div className="relative flex-1 min-w-[150px]">
          <label className="text-xs text-gray-500 mb-2 block uppercase font-bold tracking-widest">
            Genre
          </label>
          <select
            onChange={(e) => setSelectedGenre(e.target.value)}
            className="w-full bg-black text-white border border-zinc-700 rounded-lg px-4 py-3 outline-none focus:border-yellow-400 appearance-none transition-all cursor-pointer">
            <option value="">All Genres</option>
            {genres.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>
        </div>

        <div className="relative flex-1 min-w-[150px]">
          <label className="text-xs text-gray-500 mb-2 block uppercase font-bold tracking-widest">
            Release Year
          </label>
          <select
            onChange={(e) => setSelectedYear(e.target.value)}
            className="w-full bg-black text-white border border-zinc-700 rounded-lg px-4 py-3 outline-none focus:border-yellow-400 appearance-none cursor-pointer">
            <option value="">All Years</option>
            {Array.from({ length: 26 }, (_, i) => 2026 - i).map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        <div className="relative flex-1 min-w-[150px]">
          <label className="text-xs text-gray-500 mb-2 block uppercase font-bold tracking-widest">
            Sort By
          </label>
          <select
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full bg-black text-white border border-zinc-700 rounded-lg px-4 py-3 outline-none focus:border-yellow-400 appearance-none cursor-pointer">
            <option value="popularity.desc">Most Popular</option>
            <option value="vote_average.desc">Top Rated</option>
            <option value="primary_release_date.desc">Newest</option>
          </select>
        </div>
      </div>
      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {movies.map((movie) => (
            <Link
              key={movie.id}
              href={`/movies/${movie.id}`}
              className="cursor-pointer">
              <div key={movie.id} className="group relative">
                <div className="relative aspect-[2/3] rounded-xl overflow-hidden border border-white/5 transition-all group-hover:border-yellow-400/50">
                  <Image
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 right-2 bg-yellow-400 text-black font-bold px-1.5 py-0.5 rounded text-[10px] flex items-center gap-1 shadow-lg">
                    <Star className="w-3 h-3 fill-black" />
                    {movie.vote_average.toFixed(1)}
                  </div>
                </div>
                <h3 className="text-white text-sm font-medium mt-3 truncate group-hover:text-yellow-400 transition-colors">
                  {movie.title}
                </h3>
                <p className="text-gray-500 text-xs">
                  {movie.release_date?.split("-")[0]}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
