import Join from "@/components/join/join";
import About from "./components/about/about";
import Call from "./components/call/call";
import Intro from "./components/intro/intro";
import Who from "./components/who/who";
import Benefits from "./components/benefits/benefits";
import { useEffect } from "react";
import { Footer } from "@/components/footer";
const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <Intro />
      <About />
      <Benefits />
      <Who />
      <Call />
      <Join />
      <Footer />
    </>
  );
};

export default Home;
