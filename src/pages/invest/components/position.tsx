import styles from "../invest.module.scss";
import { speakerIcon, walletIcon } from "@/constants/SVG";
import { CustomButton } from "@/components/custom-button";

const Position = () => {
  return (
    <div className={styles["position"]}>
      <div className={styles["profile"]}>
        <span>{speakerIcon}</span>
        <h5>Your Position</h5>
      </div>
      <div className={styles["positionContent"]}>
        <div className={styles["positionContent__icon"]}>{walletIcon}</div>
        <h4>Connect your wallet</h4>
        <p>
          You don't have any liquidity positions. Create a new position to start
          earning fees and rewards on eligible pools.
        </p>
        <div className={styles["positionContent__buttons"]}>
          <CustomButton title="New Position" styleType="dark" />
          <CustomButton title="Connect Wallet" styleType="secondary" />
        </div>
      </div>
    </div>
  );
};

export default Position;
