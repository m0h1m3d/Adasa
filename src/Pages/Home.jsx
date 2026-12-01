import Articles from "../Components/Articles";
import Discover from "../Components/Discover";
import Hero from "../Components/Hero";
import Latest from "../Components/Latest";
import Subscribe from "../Components/Subscribe";

export default function Home() {
  return (
    <>
    <Hero />
    <Articles/>
    <Discover />
    <Latest />
    <Subscribe />
    </>
  );
}

