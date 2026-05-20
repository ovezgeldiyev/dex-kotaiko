import { CustomButton } from "@/components/custom-button";
import styles from "../explore.module.scss";
import { copyIcon, downIcon, upIcon } from "@/constants/SVG";
import uEthToken from "@/assets/images/tokens/ueth.svg";
import usdcToken from "@/assets/images/tokens/usdc.svg";
import platform from "@/assets/images/tokens/platform.png";
const Details = () => {
  return (
    <div className={styles["details"]}>
      <div className={styles["details__inner"]}>
        <div className={styles["details__head"]}>
          <CustomButton styleType="primary" title="Swap" />
          <CustomButton styleType="primary" title="Add Liquidity" />
        </div>
        <div className={styles["details__total"]}>
          <p>Total APR</p>
          <div className={styles["details__total-amount"]}>0.00%</div>
        </div>

        <div className={styles["stats"]}>
          <h5>Stats</h5>
          <div className={styles["stats__balance"]}>
            <p>Pool balances</p>
            <div className={styles["stats__progress"]}>
              <div className={styles["stats__progress-head"]}>
                <h6>507.9M WISE</h6>
                <h6>507.9M WISE</h6>
              </div>
              <div className={styles["stats__progress-inner"]}>
                <span style={{ background: "#1CACB2", width: "50%" }}></span>
                <span style={{ background: "#4970D5", width: "50%" }}></span>
              </div>
            </div>
          </div>
          <div className={styles["stats__item"]}>
            <p>Pool balances</p>
            <div className={styles["stats__item-numb"]}>
              $25.1k
              <span className={styles["up"]}>
                {upIcon}
                1.67%
              </span>
            </div>
          </div>
          <div className={styles["stats__item"]}>
            <p>24H volume</p>
            <div className={styles["stats__item-numb"]}>
              $25.1k
              <span className={styles["down"]}>
                {downIcon}
                90.85%
              </span>
            </div>
          </div>
          <div className={styles["stats__item"]}>
            <p>24H fees</p>
            <div className={styles["stats__item-numb"]}>$75.58</div>
          </div>
        </div>
        <div className={styles["links"]}>
          <h5>Links</h5>
          <div className={styles["links__item"]}>
            <div className={styles["links__item-info"]}>
              <div className={styles["links__item-icon"]}>
                <div className={styles["links__item-icon-group"]}>
                  <span>
                    <img src={uEthToken} alt="token" />
                  </span>
                  <span>
                    <img src={usdcToken} alt="token" />
                  </span>
                </div>
              </div>
              <h6>wstETH/ETH</h6>
            </div>
            <div className={styles["links__item-action"]}>
              <div className={styles["links__item-address"]}>
                <span>0xwfg....65w6f</span>{" "}
                <button
                  type="button"
                  onClick={() =>
                    navigator.clipboard.writeText("0xwfg....65w6f")
                  }
                >
                  {copyIcon}
                </button>
              </div>
              <div className={styles["links__item-plat"]}>
                <img src={platform} alt="token" />
              </div>
            </div>
          </div>
          <div className={styles["links__item"]}>
            <div className={styles["links__item-info"]}>
              <div className={styles["links__item-icon"]}>
                <img src={uEthToken} alt="token" />
              </div>
              <h6>wstETH</h6>
            </div>
            <div className={styles["links__item-action"]}>
              <div className={styles["links__item-address"]}>
                <span>0xwfg....65w6f</span>{" "}
                <button
                  type="button"
                  onClick={() =>
                    navigator.clipboard.writeText("0xwfg....65w6f")
                  }
                >
                  {copyIcon}
                </button>
              </div>
              <div className={styles["links__item-plat"]}>
                <img src={platform} alt="token" />
              </div>
            </div>
          </div>{" "}
          <div className={styles["links__item"]}>
            <div className={styles["links__item-info"]}>
              <div className={styles["links__item-icon"]}>
                <img src={uEthToken} alt="token" />
              </div>
              <h6>ETH</h6>
            </div>
            <div className={styles["links__item-action"]}>
              <div className={styles["links__item-plat"]}>
                <img src={platform} alt="token" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
