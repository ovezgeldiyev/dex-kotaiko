import "./i18n";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/home/home";
import "@/assets/css/main.scss";
import { Header } from "./components/header";
import Swap from "./pages/swap/swap";
import shape from "@/assets/images/grid.svg";
import { chatIcon } from "./constants/SVG";
import Market from "./pages/market/market";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import Invest from "./pages/invest/invest";
import MarketDetail from "./pages/market-detail/market-detail";
import Explore from "./pages/explore/explore";

function App() {
  const [connected, setConnected] = useState<boolean>(false);
  const { i18n } = useTranslation();
  useEffect(() => {
    const savedLang = localStorage.getItem("preferredLang");
    if (savedLang) {
      i18n.changeLanguage(savedLang);
    }
  }, [i18n]);

  return (
    <>
      <Header connected={connected} setConnected={setConnected} />
      <main className="main">
        <div className="main__circle">
          <div className="main__circle-inner"></div>
        </div>
        <div className="main__bg">
          <div className="main__bg-shape">
            <img src={shape} alt="shape" />
          </div>
          <div className="main__bg-shape">
            <img src={shape} alt="shape" />
          </div>
        </div>
        <Routes>
          <Route path="" element={<Home />} />
          <Route path="/swap" element={<Swap />} />
          <Route path="/market" element={<Market />} />
          <Route path="/market/1" element={<MarketDetail />} />
          <Route path="/invest" element={<Invest />} />
          <Route path="/explore" element={<Explore />} />
        </Routes>
        <div className="chat">{chatIcon}</div>
      </main>
    </>
  );
}

export default App;
