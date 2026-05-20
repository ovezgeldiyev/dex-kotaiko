import { Link } from "react-router-dom";
import { SwapGroup } from "../swap-group";
import styles from "./review-limit.module.scss";
import { CustomButton } from "../custom-button";
const ReviewLimit = ({
  setModal,
}: {
  setModal: (value: string | null) => void;
}) => {
  return (
    <div className={styles["review"]}>
      <div className={styles["review__group"]}>
        <SwapGroup />
      </div>
      <div className={styles["info"]}>
        <div className={styles["info__item"]}>
          <p>Limit price</p>
          <h6>1 USCD = 0.00022 WETH ($1.00)</h6>
        </div>
        <div className={styles["info__item"]}>
          <p>Expiry</p>
          <h6>09/07/25, 11:56 AM</h6>
        </div>
        <div className={styles["info__item"]}>
          <p>Fee</p>
          <h6>1 USCD = 0.00022 WETH ($1.00)</h6>
        </div>
        <div className={styles["info__item"]}>
          <p>Limit price</p>
          <h6>$0</h6>
        </div>
        <div className={styles["info__item"]}>
          <p>$0</p>
          <h6>$0.05</h6>
        </div>
      </div>
      <div className={styles["attent"]}>
        Please be aware that the execution for limits may vary based on
        real-time market fluctuations and Ethereum network congestion. Limits
        may not execute exactly when tokens reach the specified price.
        <br />
        Canceling a limit has a network cost.
        <Link to="/">Learn more</Link>
      </div>
      <div className={styles["btn"]}>
        <CustomButton
          onClick={() => setModal(null)}
          title="Place order"
          styleType="primary"
        />
      </div>
    </div>
  );
};

export default ReviewLimit;
