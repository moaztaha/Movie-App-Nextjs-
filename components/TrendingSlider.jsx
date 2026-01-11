"use client";
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";
import { Star, Flame } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import Link from "next/link";

export default function TrendingSlider() {
  const [trending, setTrending] = useState([]);

  useEffect(() => {
    const fetchTrending = async () => {
      const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
      const res = await fetch(
        `https://api.themoviedb.org/3/trending/all/day?api_key=${apiKey}&language=en-US`
      );
      const data = await res.json();
      setTrending(data.results);
    };
    fetchTrending();
  }, []);

  return (
    <section className="py-12 bg-black px-4 md:px-10 lg:px-36">
      <div className="flex items-center gap-3 mb-8">
        <div className=" border border-yellow-400 p-2 rounded-lg">
          <Flame className="text-yellow-400 kw-7 h-7 " />
        </div>
        <h2 className="text-2xl font-bold text-white uppercase tracking-widest">
          Trending Now
        </h2>
      </div>

      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={20}
        navigation={true}
        autoplay={{ delay: 4000 }}
        breakpoints={{
          320: { slidesPerView: 2, spaceBetween: 10 },
          640: { slidesPerView: 3, spaceBetween: 15 },
          1024: { slidesPerView: 5, spaceBetween: 20 },
          1280: { slidesPerView: 6, spaceBetween: 25 },
        }}
        className="swiper">
        {trending.map((item) => (
          <SwiperSlide key={item.id}>
            <Link
              href={
                item.media_type === "tv"
                  ? `/tv-series/${item.id}`
                  : `/movies/${item.id}`
              }
              className="cursor-pointer group block">
              <div className="relative">
                <div className="absolute top-2 left-2 z-10 bg-black/60 backdrop-blur-md text-[9px] text-white px-2 py-0.5 rounded border border-white/10 uppercase font-bold">
                  {item.media_type === "movie" ? "Movie" : "TV"}
                </div>

                <div className="relative aspect-[2/3] rounded-xl overflow-hidden border border-zinc-800 group-hover:border-yellow-400 transition-all duration-300 shadow-lg">
                  <Image
                    src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
                    alt={item.title || item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                    <div className="flex items-center gap-1 mb-1">
                      <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                      <span className="text-white text-xs font-bold">
                        {item.vote_average?.toFixed(1)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-3">
                  <h3 className="text-white text-sm font-medium truncate group-hover:text-yellow-400 transition-colors">
                    {item.title || item.name}
                  </h3>
                  <p className="text-zinc-500 text-[10px] mt-1">
                    {
                      (item.release_date || item.first_air_date || "").split(
                        "-"
                      )[0]
                    }
                  </p>
                </div>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
