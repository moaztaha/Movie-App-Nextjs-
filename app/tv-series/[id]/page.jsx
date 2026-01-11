"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { Star, Calendar, Layers, Play, Plus, Info } from "lucide-react";

export default function TvDetailsPage() {
  const { id } = useParams();
  const [series, setSeries] = useState(null);
  const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;

  useEffect(() => {
    const fetchTvData = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/tv/${id}?api_key=${apiKey}&language=en-US`
        );
        const data = await res.json();
        setSeries(data);
      } catch (error) {
        console.error("Error fetching TV details:", error);
      }
    };
    if (id) fetchTvData();
  }, [id, apiKey]);

  if (!series)
    return (
      <div className="h-screen bg-black flex items-center justify-center text-yellow-400 font-black animate-pulse uppercase">
        Loading Series Details...
      </div>
    );

  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
      <div className="absolute top-0 left-0 w-full h-[80vh] z-0">
        <Image
          src={`https://image.tmdb.org/t/p/original${series.backdrop_path}`}
          alt={series.name}
          fill
          className="object-cover opacity-40 shadow-inner"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 pt-44 px-4 md:px-10 lg:px-32">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          <div className="w-full md:w-[380px] flex-shrink-0">
            <div className="relative aspect-[2/3] rounded-3xl overflow-hidden border border-white/10 shadow-2xl group">
              <Image
                src={`https://image.tmdb.org/t/p/w500${series.poster_path}`}
                alt={series.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="bg-zinc-900/50 backdrop-blur-md p-4 rounded-2xl border border-white/5 text-center">
                <p className="text-zinc-500 text-[10px] uppercase font-bold mb-1 tracking-widest">
                  Seasons
                </p>
                <p className="text-yellow-400 font-black text-2xl">
                  {series.number_of_seasons}
                </p>
              </div>
              <div className="bg-zinc-900/50 backdrop-blur-md p-4 rounded-2xl border border-white/5 text-center">
                <p className="text-zinc-500 text-[10px] uppercase font-bold mb-1 tracking-widest">
                  Episodes
                </p>
                <p className="text-yellow-400 font-black text-2xl">
                  {series.number_of_episodes}
                </p>
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter leading-[0.85]">
                {series.name}
              </h1>
              <div className="flex items-center gap-4">
                <span className="bg-yellow-400 text-black px-3 py-1 rounded font-black text-xs uppercase shadow-lg shadow-yellow-400/20">
                  {series.status}
                </span>
                {series.tagline && (
                  <p className="text-zinc-500 font-bold italic tracking-wider opacity-80">
                    "{series.tagline}"
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-8">
              <div className="flex items-center gap-2">
                <Star className="text-yellow-400 fill-yellow-400" size={20} />
                <span className="text-xl font-black">
                  {series.vote_average?.toFixed(1)}
                </span>
              </div>
              <div className="flex items-center gap-2 text-zinc-300 font-bold border-l border-zinc-800 pl-8">
                <Layers size={18} className="text-yellow-400" />
                <span>{series.genres?.[0]?.name}</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-300 font-bold border-l border-zinc-800 pl-8">
                <Calendar size={18} className="text-yellow-400" />
                <span>{series.first_air_date?.split("-")[0]}</span>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-yellow-400 font-black uppercase text-xs tracking-[0.3em] flex items-center gap-2">
                <Info size={14} /> Storyline
              </h3>
              <p className="text-zinc-300 text-xl leading-relaxed max-w-3xl font-medium">
                {series.overview}
              </p>
            </div>

            <div className="flex flex-wrap gap-5 pt-4">
              <button className="flex items-center gap-3 bg-yellow-400 text-black px-12 py-5 rounded-full font-black uppercase tracking-widest hover:bg-white transition-all active:scale-95 shadow-xl shadow-yellow-400/10">
                <Play size={22} fill="black" /> Watch Trailer
              </button>
              <button className="flex items-center gap-3 bg-zinc-900 border border-white/10 text-white px-10 py-5 rounded-full font-black uppercase tracking-widest hover:bg-zinc-800 transition-all">
                <Plus size={22} /> Add to Watchlist
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
