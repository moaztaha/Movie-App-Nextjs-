import Hero from "../components/Hero";
import TopMoviesSlider from "../components/TopMoviesSlider";
import TopSeriesSlider from "../components/TopSeriesSlider";
import TrendingSlider from "../components/TrendingSlider";

export default function Home() {
  return (
    <div className="bg-black  text-white">
      <Hero />
      <TopMoviesSlider />
      <TopSeriesSlider />
      <TrendingSlider />
    </div>
  );
}
