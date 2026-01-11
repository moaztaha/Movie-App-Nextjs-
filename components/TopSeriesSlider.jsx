"use client";
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";
import { Star, Tv } from "lucide-react"; 

import "swiper/css";
import "swiper/css/navigation";
import Link from "next/link";

export default function TopSeriesSlider() {
  const [series, setSeries] = useState([]);

  useEffect(() => {
    const fetchTopSeries = async () => {
      const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
      const res = await fetch(
        `https://api.themoviedb.org/3/tv/top_rated?api_key=${apiKey}&language=en-US&page=1`
      );
      const data = await res.json();
      setSeries(data.results);
    };
    fetchTopSeries();
  }, []);

  return (
    <section className="py-12 bg-black px-4 md:px-10 lg:px-36">
      <div className="flex items-center gap-3 mb-8">
        <Tv className="text-yellow-400 w-8 h-8" />
        <h2 className="text-2xl font-bold text-white uppercase tracking-widest">
          Top Rated TV Series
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
        {series.map((show) => (
          <SwiperSlide key={show.id}>
            <Link href={`/tv-series/${show.id}`} className="cursor-pointer">
              <div className="group relative">
                <div className="relative aspect-[2/3] rounded-xl overflow-hidden border border-zinc-800 group-hover:border-yellow-400 transition-all duration-300">
                  <Image
                    src={`https://image.tmdb.org/t/p/w500${show.poster_path}`}
                    alt={show.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  <div className="absolute bottom-2 left-2 bg-yellow-400 text-black px-2 py-0.5 rounded flex items-center gap-1">
                    <Star className="w-3 h-3 fill-black" />
                    <span className="text-[11px] font-bold">
                      {show.vote_average.toFixed(1)}
                    </span>
                  </div>
                </div>

                <div className="mt-3 px-1">
                  <h3 className="text-white text-sm font-semibold truncate group-hover:text-yellow-400 transition-colors">
                    {show.name}
                  </h3>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-zinc-500 text-[10px] uppercase font-medium">
                      Series • {show.first_air_date?.split("-")[0]}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
