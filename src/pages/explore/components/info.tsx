import { globeIcon } from "@/constants/SVG";
import styles from "../explore.module.scss";
import platform from "@/assets/images/tokens/platform.png";
const Info = () => {
  return (
    <div className={styles["info"]}>
      <div className={styles["info__head"]}>
        <div className={styles["info__head-numb"]}>
          <p>Past day</p>
          <div className={styles["info__head-numb-price"]}>
            $4,020.35 <span>0.3%</span>
          </div>
        </div>
        <div className={styles["info__head-action"]}>
          <button type="button" className={styles["info__head-action-btn"]}>
            <img src={platform} alt="" />
          </button>
          <button type="button" className={styles["info__head-action-btn"]}>
            {globeIcon}
          </button>
        </div>
      </div>
      <div className="info__inner"></div>
    </div>
  );
};

export default Info;
