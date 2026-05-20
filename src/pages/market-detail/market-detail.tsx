import { useState } from "react";
import { chevronLeft, globeIcon, twitterBig } from "@/constants/SVG";
import styles from "./market-detail.module.scss";
import eth from "@/assets/images/tokens/ethM.svg";
import etherscan from "@/assets/images/market/etherscan.svg";
import { SwapGroup } from "@/components/swap-group";
import { Options } from "@/components/options";
import Transactions from "./components/transactions";
import Pools from "./components/pools";
import { useNavigate } from "react-router-dom";
import Chart from "./components/chart";

const MarketDetail = () => {
  const [activeTab, setActiveTab] = useState<"transactions" | "pools">(
    "transactions"
  );
  const navigate = useNavigate();
  return (
    <div className={styles["detailSec"]}>
      <div className="auto__container">
        <div className={styles["detail"]}>
          <div className={styles["detailHead"]}>
            <div
              className={styles["detail__back"]}
              onClick={() => navigate("/market")}
            >
              {chevronLeft}
            </div>
            <div className={styles["detailHead__icon"]}>
              <img src={eth} alt="token" />
            </div>
            <h4>
              <b>Ethereum</b>
              ETH
            </h4>
          </div>

          <div className={styles["detail__row"]}>
            <div className={styles["detail__col"]}>
              <div className={styles["detailSwap"]}>
                <div className={styles["detailSwap__top"]}>
                  <Options />
                </div>
                <SwapGroup />
              </div>

              <div className={styles["detailInfo"]}>
                <h5>Info</h5>
                <div className={styles["detailInfo__row"]}>
                  <div className={styles["detailInfo__item"]}>
                    <span>
                      <img src={etherscan} alt="etherscan" />
                    </span>
                    Etherscan
                  </div>
                  <div className={styles["detailInfo__item"]}>
                    <span>{globeIcon}</span>
                    Website
                  </div>
                  <div className={styles["detailInfo__item"]}>
                    <span>{twitterBig}</span>
                    Twitter
                  </div>
                </div>
                <p>
                  Ethereum is a smart contract platform for decentralized
                  applications (a blockchain). Ethereum was founded by Vitalik
                  Buterin, Anthony Di Iorio, Mihai Alisie, etc. and launched in
                  2015.
                </p>
                <button type="button" className={styles["detailInfo__more"]}>
                  Show more
                </button>
              </div>
            </div>

            <div className={styles["detailMain"]}>
              <div className={styles["detailMain__top"]}>
                <div className={styles["detailMain__price"]}>
                  <p>Price</p>
                  <div className={styles["detailMain__price-row"]}>
                    <h4>$4,020.35</h4>
                    <span>+7.71%</span>
                  </div>
                </div>
                <div className={styles["detailMain__social"]}>
                  <a href="#">
                    <img src={etherscan} alt="etherscan" />
                  </a>
                  <a href="#">{globeIcon}</a>
                  <a href="#">{twitterBig}</a>
                </div>
              </div>

              <div className={styles["detailMain__chart"]}>
                <Chart />
              </div>

              <div className={styles["detailMain__wrapper"]}>
                <div className={styles["head"]}>
                  <div className={styles["head__tabs"]}>
                    <button
                      type="button"
                      className={
                        activeTab === "transactions" ? styles["active"] : ""
                      }
                      onClick={() => setActiveTab("transactions")}
                    >
                      <span>Transactions</span>
                    </button>
                    <button
                      type="button"
                      className={activeTab === "pools" ? styles["active"] : ""}
                      onClick={() => setActiveTab("pools")}
                    >
                      <span>Pools</span>
                    </button>
                  </div>
                </div>

                <div className={styles["detailMain__table"]}>
                  {activeTab === "transactions" && <Transactions />}
                  {activeTab === "pools" && <Pools />}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketDetail;
