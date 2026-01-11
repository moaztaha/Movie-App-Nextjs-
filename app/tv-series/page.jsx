"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import {  Tv } from "lucide-react";
import Link from "next/link";

export default function TvSeriesPage() {
  const [series, setSeries] = useState([]);
  const [genres, setGenres] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [selectedGenre, setSelectedGenre] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [sortBy, setSortBy] = useState("popularity.desc");

  const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/genre/tv/list?api_key=${apiKey}`)
      .then((res) => res.json())
      .then((data) => setGenres(data.genres || []));
  }, [apiKey]);

  useEffect(() => {
    const fetchSeries = async () => {
      setIsLoading(true);
      const url = `https://api.themoviedb.org/3/discover/tv?api_key=${apiKey}&with_genres=${selectedGenre}&first_air_date_year=${selectedYear}&sort_by=${sortBy}&page=1`;

      const res = await fetch(url);
      const data = await res.json();
      setSeries(data.results || []);
      setIsLoading(false);
    };
    fetchSeries();
  }, [selectedGenre, selectedYear, sortBy, apiKey]);

  return (
    <main className="min-h-screen bg-black pt-28 pb-10 px-4 md:px-10 lg:px-36">
      <div className="flex items-center gap-4 mb-10">
        <div className="p-3 bg-yellow-400 rounded-2xl">
          <Tv className="text-black w-8 h-8" />
        </div>
        <div>
          <h1 className="text-3xl md:text-5xl font-black text-white uppercase italic tracking-tighter">
            TV <span className="text-yellow-400">Series</span>
          </h1>
          <p className="text-zinc-500 text-sm font-bold uppercase tracking-widest">
            Global Collection
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12 bg-zinc-900/30 p-6 rounded-3xl border border-white/5 backdrop-blur-xl">
        <div className="space-y-2">
          <label className="text-[10px] text-yellow-400 font-black uppercase ml-2">
            Category
          </label>
          <select
            onChange={(e) => setSelectedGenre(e.target.value)}
            className="w-full bg-black/60 text-white border border-zinc-800 p-3.5 rounded-xl outline-none focus:border-yellow-400 transition-all appearance-none cursor-pointer">
            <option value="">All Genres</option>
            {genres.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] text-yellow-400 font-black uppercase ml-2">
            Release Year
          </label>
          <select
            onChange={(e) => setSelectedYear(e.target.value)}
            className="w-full bg-black/60 text-white border border-zinc-800 p-3.5 rounded-xl outline-none focus:border-yellow-400 transition-all appearance-none cursor-pointer">
            <option value="">Any Year</option>
            {Array.from({ length: 40 }, (_, i) => 2026 - i).map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] text-yellow-400 font-black uppercase ml-2">
            Sort Order
          </label>
          <select
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full bg-black/60 text-white border border-zinc-800 p-3.5 rounded-xl outline-none focus:border-yellow-400 transition-all appearance-none cursor-pointer">
            <option value="popularity.desc">Most Popular</option>
            <option value="vote_average.desc">Top Rated</option>
            <option value="first_air_date.desc">Latest Airing</option>
          </select>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-6 gap-y-12">
          {series.map((item) => (
            <Link href={`/tv-series/${item.id}`} className="cursor-pointer">
              <div key={item.id} className="group relative">
                <div className="relative aspect-[2/3] rounded-2xl overflow-hidden mb-4 border border-zinc-800 group-hover:border-yellow-400 transition-all shadow-2xl">
                  <Image
                    src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3 bg-yellow-400 text-black font-black px-2 py-0.5 rounded text-[10px] shadow-lg">
                    {item.vote_average.toFixed(1)}
                  </div>
                </div>
                <h3 className="text-white font-bold text-sm truncate uppercase group-hover:text-yellow-400 transition-colors">
                  {item.name}
                </h3>
                <p className="text-zinc-500 text-[11px] font-medium mt-1">
                  TV Series • {item.first_air_date?.split("-")[0]}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
