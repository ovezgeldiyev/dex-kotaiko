import {
  arrangeIcon,
  closeIcon2,
  speakerIcon,
  walletIcon,
} from "@/constants/SVG";
import styles from "../invest.module.scss";
import { CustomButton } from "@/components/custom-button";
import classNames from "classnames";
import { CustomSelect } from "@/components/custom-select";
import { Networks } from "@/components/networks";
import { protocolList, statusList } from "@/constants/modul";

const CurrentPosition = () => {
  return (
    <div className={classNames(styles["position"], styles["big"])}>
      <div className={classNames(styles["profile"], styles["active"])}>
        <span>{speakerIcon}</span>
        <h5>Your Position</h5>
      </div>
      <div className={styles["position__tools"]}>
        <div className={styles["position__select"]}>
          <CustomSelect
            styleType="secondary"
            list={statusList}
            selected={statusList[0]}
          />
        </div>
        <div className={styles["position__select"]}>
          <CustomSelect
            styleType="dark"
            list={statusList}
            selected={statusList[0]}
          />
        </div>
        <div className={styles["position__select"]}>
          <CustomSelect
            styleType="dark"
            list={protocolList}
            selected={protocolList[0]}
          />
        </div>
        <div className={styles["position__networks"]}>
          <div className={styles["position__networks-inner"]}>
            <Networks />
          </div>
        </div>
      </div>
      <div className={styles["position__main"]}>
        <div className={styles["positionContent"]}>
          <div className={styles["positionContent__icon"]}>{walletIcon}</div>
          <h4>No positions</h4>
          <p>
            You don't have any liquidity positions. Create a new position to
            start earning fees and rewards on eligible pools.
          </p>
          <div className={styles["positionContent__buttons"]}>
            <CustomButton title="Explore pools" styleType="dark" />
            <CustomButton title="New position" styleType="secondary" />
          </div>
        </div>
      </div>

      <div className={styles["fee"]}>
        <div className={styles["fee__content"]}>
          <div className={styles["fee__icon"]}>{arrangeIcon}</div>
          <div className={styles["fee__title"]}>
            <h5>Looking for your closed positions?</h5>
            <p>You can see them by using the filter at the top of the page.</p>
          </div>
        </div>
        <div className={styles["fee__action"]}>
          <CustomButton title="Cancel" styleType="primary" icon={closeIcon2} />
        </div>
      </div>
    </div>
  );
};

export default CurrentPosition;
