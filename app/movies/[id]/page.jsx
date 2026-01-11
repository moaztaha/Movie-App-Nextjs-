"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { Star, Clock, Calendar, Play, Plus } from "lucide-react";

export default function DetailsPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;

  useEffect(() => {
    const fetchDetails = async () => {
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${apiKey}&append_to_response=videos`
      );
      const data = await res.json();
      setMovie(data);
    };
    if (id) fetchDetails();
  }, [id, apiKey]);

  if (!movie)
    return (
      <div className="h-screen bg-black flex items-center justify-center text-yellow-400">
        Loading...
      </div>
    );

  return (
    <div className="min-h-screen bg-black text-white relative">
      <div className="absolute top-0 left-0 w-full h-[70vh] z-0">
        <Image
          src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
          alt={movie.title}
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 pt-40 px-4 md:px-10 lg:px-36 flex flex-col md:flex-row gap-10">
        <div className="w-full md:w-80 flex-shrink-0 shadow-2xl rounded-2xl overflow-hidden border border-white/10">
          <Image
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            width={500}
            height={750}
            className="w-full h-auto"
          />
        </div>

        <div className="flex-1 space-y-6">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-6xl font-black uppercase italic leading-tight">
              {movie.title}
            </h1>
            <p className="text-yellow-400 font-bold italic text-lg">
              {movie.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-bold">
            <div className="flex items-center gap-2 bg-yellow-400 text-black px-3 py-1 rounded-md">
              <Star size={16} fill="black" />
              {movie.vote_average.toFixed(1)}
            </div>
            <div className="flex items-center gap-2 text-zinc-400">
              <Clock size={16} />
              {movie.runtime} min
            </div>
            <div className="flex items-center gap-2 text-zinc-400">
              <Calendar size={16} />
              {movie.release_date?.split("-")[0]}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {movie.genres?.map((genre) => (
              <span
                key={genre.id}
                className="border border-zinc-700 px-4 py-1.5 rounded-full text-xs uppercase tracking-widest bg-white/5">
                {genre.name}
              </span>
            ))}
          </div>

          <p className="text-zinc-300 text-lg leading-relaxed max-w-3xl">
            {movie.overview}
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button className="flex items-center gap-2 bg-yellow-400 text-black px-8 py-4 rounded-full font-black uppercase transition-transform hover:scale-105 cursor-pointer">
              <Play size={20} fill="black" /> Watch Trailer
            </button>
            <button className="flex items-center gap-2 bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-full font-black uppercase border border-white/20 hover:bg-white/20 transition-all cursor-pointer">
              <Plus size={20} /> Add to List
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
