"use client";

import { motion } from "framer-motion";
import { CircleX, Menu, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTrim, setSearhTrim] = useState("");
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const fetchSuggestions = async (query) => {
    if (!query.trim()) {
      setSearchSuggestions([]);
      return;
    }
    try {
      const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
      const url = `https://api.themoviedb.org/3/search/multi?api_key=${apiKey}&query=${encodeURIComponent(
        query
      )}`;
      const res = await fetch(url, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        const filterdData =
          data.results
            ?.filter(
              (item) => item.media_type === "movie" || item.media_type === "tv"
            )
            .slice(0, 5) || [];
        setSearchSuggestions(filterdData);
      } else {
        setSearchSuggestions([]);
      }
    } catch (error) {
      console.log(error);
      setSearchSuggestions([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = () => {
    if (isSearchOpen) {
      setIsSearchOpen(false);
      setSearchSuggestions([]);
      setSearhTrim("");
    } else if (searchTrim.trim()) {
      setIsSearchOpen(true);
    }
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      fetchSuggestions(searchTrim);
    }, 500);

    return () => clearTimeout(delay);
  }, [searchTrim]);

  const pathname = usePathname();
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Movies", href: "/movies" },
    { name: "Tv Series", href: "/tv-series" },
  ];
  return (
    <motion.header
      className="bg-transparent px-4 py-4 md:px-10 z-50 w-full xl:px-36 absolute top-0 left-0 "
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}>
      {/* desktop Nav */}
      <div className="flex flex-row items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="text-3xl font-semibold md:text-4xl text-yellow-400">
          CinaMix
        </Link>

        {/* Mobile Toggle Menu */}
        <motion.button
          className="md:hidden  text-yellow-400  cursor-pointer "
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          whileTap={{ scale: 0.9 }}>
          {isMenuOpen ? (
            <CircleX className="w-7 h-7" />
          ) : (
            <Menu className="w-7 h-7" />
          )}
        </motion.button>

        {/* Search Bar */}
        <div className=" relative w-full md:w-1/3 md:mx-8 hidden md:block ">
          <input
            type="text"
            placeholder="Search movies"
            value={searchTrim}
            onChange={(e) => setSearhTrim(e.target.value)}
            className="w-full px-4 py-2 lg:py-4 text-sm text-white backdrop-blur-md bg-zinc-900/60 border border-gray-600 focus:outline-none placeholder-gray-400  rounded-xl focus:border-yellow-300 pr-10 "
          />
          <button
            onClick={handleSearch}
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-default">
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-yellow-400 border-t-transparent rounded-full"></div>
            ) : isSearchOpen && searchSuggestions.length > 0 ? (
              <X className="w-5 h-5 text-yellow-400 cursor-pointer" />
            ) : (
              <Search className="w-5 h-5 text-yellow-400 cursor-pointer" />
            )}
          </button>
          {isSearchOpen && (
            <div className="absolute top-full w-full border-b backdrop-blur-md bg-zinc-900/50  border-gray-500 rounded-md shadow-md z-50">
              {searchSuggestions.length > 0 ? (
                searchSuggestions.map((item) => (
                  <Link
                    key={item.id}
                    href={
                      item.media_type === "tv"
                        ? `/tv-series/${item.id}`
                        : `/movies/${item.id}`
                    }
                    className="group cursor-pointer">
                    <div className="flex items-center  p-2 gap-3 rounded-md cursor-pointer hover:bg-white/5   transition-colors border border-white/5">
                      <Image
                        src={`https://image.tmdb.org/t/p/w200${item.poster_path}`}
                        alt={item.title || item.name}
                        width={40}
                        height={60}
                        className="rounded-md object-cover shadow-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-yellow-400 line-clamp-1">
                          {item.title || item.name || "Unnamed"}
                        </h3>
                        <p className="text-xs text-gray-400 mt-1">
                          {(
                            item.release_date ||
                            item.first_air_date ||
                            ""
                          ).split("-")[0] || "N/A"}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="text-sm p-2">No Result Found...</div>
              )}
            </div>
          )}
        </div>

        <nav className=" hidden md:flex md:items-center md:space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm sm:text-base text-white font-medium relative pb-1  ${
                pathname === link.href ? "text-white" : "hover:text-yellow-400"
              }`}>
              {link.name}
              {pathname === link.href && (
                <motion.span
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-400"
                  layoutId="underline"
                  transition={{ duration: 0.3 }}
                />
              )}
            </Link>
          ))}
        </nav>
      </div>

      {/* Mobile Nav */}
      <motion.div
        className={`md:hidden absolute left-0 w-full z-50 backdrop-blur-md bg-[rgba(24,24,27,0.5)] mt-3 px-4 py-4 ${
          isMenuOpen ? "block" : "hidden"
        }`}
        initial={{ y: -20, opacity: 0 }}
        animate={isMenuOpen ? { y: 0, opacity: 1 } : { y: -20, opacity: 0 }}
        transition={{ duration: 0.3 }}>
        {/* Mobile Serch Bar */}
        <div className=" relative w-full  mb-4 ">
          <input
            type="text"
            value={searchTrim}
            onChange={(e) => setSearhTrim(e.target.value)}
            placeholder="Search movies"
            className="w-full px-4 py-2  text-sm  bg-white border text-black border-gray-500 focus:outline-none placeholder-gray-500  rounded-xl focus:border-white pr-10 "
          />
          <button
            onClick={handleSearch}
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-default">
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-yellow-400 border-t-transparent rounded-full"></div>
            ) : isSearchOpen && searchSuggestions.length > 0 ? (
              <X className="w-5 h-5 text-yellow-400 cursor-pointer" />
            ) : (
              <Search className="w-5 h-5 text-yellow-400 cursor-pointer" />
            )}
          </button>
          {isSearchOpen && (
            <div className="absolute top-full w-full border-b backdrop-blur-md bg-zinc-900/50 border-gray-500 rounded-md shadow-md z-50">
              {searchSuggestions.length > 0 ? (
                searchSuggestions.map((item) => (
                  <Link
                    key={item.id}
                    href={
                      item.media_type === "tv"
                        ? `/tv-series/${item.id}`
                        : `/movies/${item.id}`
                    }
                    className="group cursor-pointer">
                    <div className="flex items-center  p-2 gap-3 rounded-md cursor-pointer hover:bg-zinc-800/70 transition-colors border border-white/5">
                      <Image
                        src={`https://image.tmdb.org/t/p/w200${item.poster_path}`}
                        alt={item.title || item.name}
                        width={40}
                        height={60}
                        className="rounded-md object-cover shadow-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-yellow-400 line-clamp-1">
                          {item.title || item.name || "Unnamed"}
                        </h3>
                        <p className="text-xs text-gray-400 mt-1">
                          {(
                            item.release_date ||
                            item.first_air_date ||
                            ""
                          ).split("-")[0] || "N/A"}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="text-sm p-2">No Result Found...</div>
              )}
            </div>
          )}
        </div>
        {/* Mobile Nav Links */}
        <nav className="flex flex-col items-center  gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-white block text-base font-medium w-full text-center px-2 py-2 hover:bg-white/5 hover:text-yellow-400">
              {link.name}
            </Link>
          ))}
        </nav>
      </motion.div>
    </motion.header>
  );
}
