import { chevronLeft } from "@/constants/SVG";
import Chart from "./components/chart";
import Details from "./components/details";
import Info from "./components/info";
import Transactions from "./components/transactions";
import styles from "./explore.module.scss";
import usdcToken from "@/assets/images/tokens/usdc.svg";
import uEthToken from "@/assets/images/tokens/ueth.svg";
import { useNavigate } from "react-router-dom";
const Explore = () => {
  const navigate = useNavigate();
  return (
    <div className={styles["layout"]}>
      <div className="auto__container">
        <div className={styles["breadcrumb"]}>
          <button type="button" onClick={() => navigate(-1)}>
            {chevronLeft}
          </button>
          <div className={styles["breadcrumb__info"]}>
            <div className={styles["breadcrumb__info-icon"]}>
              <div className={styles["breadcrumb__info-icon-group"]}>
                <span>
                  <img src={uEthToken} alt="token" />
                </span>
                <span>
                  <img src={usdcToken} alt="token" />
                </span>
              </div>
            </div>
            <h4>wstETH/ETH</h4>
          </div>
        </div>
        <div className={styles["layout__inner"]}>
          <div className={styles["layout__side"]}>
            <div className={styles["layout__inner-box"]}>
              <Details />
            </div>
          </div>
          <div className={styles["layout__main"]}>
            <div className={styles["layout__inner-box"]}>
              <Info />
              <Chart />
            </div>
            <div className={styles["layout__inner-box"]}>
              <h5>Transactions</h5>
              <div className={styles["table__outer"]}>
                <Transactions />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explore;
