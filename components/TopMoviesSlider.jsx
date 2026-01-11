"use client";
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";
import { PlayCircle, Star, Trophy } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import Link from "next/link";

export default function TopMoviesSlider() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchTopMovies = async () => {
      const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/top_rated?api_key=${apiKey}&language=en-US&page=1`
      );
      const data = await res.json();
      setMovies(data.results);
    };
    fetchTopMovies();
  }, []);

  return (
    <section className="py-12 bg-black px-4 md:px-10 lg:px-36">
      <div className="flex items-center gap-3 mb-8">
        <Trophy className="text-yellow-400 w-8 h-8" />
        <h2 className="text-2xl font-bold text-white uppercase tracking-widest">
          Top Rated Movies
        </h2>
      </div>

      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={20}
        navigation={true}
        breakpoints={{
          320: { slidesPerView: 2, spaceBetween: 10 },
          640: { slidesPerView: 3, spaceBetween: 15 },
          1024: { slidesPerView: 5, spaceBetween: 20 },
          1280: { slidesPerView: 6, spaceBetween: 25 },
        }}
        className="swiper">
        {movies.map((item) => (
          <SwiperSlide key={item.id}>
            <Link href={`/movies/${item.id}`} className="group block">
              <div className="relative transition-all duration-300">
                <div className="relative aspect-[2/3] rounded-xl overflow-hidden border border-zinc-800 group-hover:border-yellow-400">
                  <Image
                    src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
                    alt={item.title || item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                    <PlayCircle className="text-yellow-400 w-12 h-12 shadow-2xl" />
                    <span className="text-white font-bold text-xs uppercase">
                      View Details
                    </span>
                  </div>
                </div>

                <div className="mt-3">
                  <h3 className="text-white text-sm font-medium truncate group-hover:text-yellow-400 transition-colors">
                    {item.title || item.name}
                  </h3>
                </div>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
