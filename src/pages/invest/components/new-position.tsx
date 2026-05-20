import styles from "../invest.module.scss";
import {
  arrangeIcon,
  chevronRight,
  infoIcon,
  listIcon,
  resetIcon,
  settingsIcon,
  speakerIcon,
} from "@/constants/SVG";
import { CustomSelect } from "@/components/custom-select";
import { pairTokens, pairTokens2, positionList } from "@/constants/modul";
import classNames from "classnames";
import { CustomButton } from "@/components/custom-button";

const NewPosition = () => {
  return (
    <div className={styles["post"]}>
      <div className={styles["post__top"]}>
        <p>Your Positions</p>
        {chevronRight}
        <p>New position</p>
      </div>
      <div className={styles["postMain"]}>
        <div className={styles["postMain__head"]}>
          <div className={styles["profile"]}>
            <span>{speakerIcon}</span>
            <h5>New position</h5>
          </div>
          <div className={styles["postMain__tools"]}>
            <button type="button" className={styles["postMain__reset"]}>
              <span>
                Reset
                {resetIcon}
              </span>
            </button>
            <div className={styles["postMain__select"]}>
              <CustomSelect
                styleType="dark"
                list={positionList}
                selected={positionList[0]}
              />
            </div>

            <button type="button" className={styles["postMain__settings"]}>
              <span>{settingsIcon}</span>
            </button>
          </div>
        </div>
        <div className={styles["postMain__row"]}>
          <div className={styles["steps"]}>
            <div className={classNames(styles["stepsItem"], styles["active"])}>
              <div className={styles["stepsItem__number"]}>
                1 <span> </span>
              </div>
              <div className={styles["stepsItem__title"]}>
                <p>Step 1</p>
                <h6>Select token pair and fees</h6>
              </div>
            </div>
            <div className={styles["stepsItem"]}>
              <div className={styles["stepsItem__number"]}>2</div>
              <div className={styles["stepsItem__title"]}>
                <p>Step 2</p>
                <h6>Set price range and deposit amounts</h6>
              </div>
            </div>
          </div>
          <div className={styles["pair"]}>
            <div className={styles["pair__title"]}>
              <h6>Select pair</h6>
              <p>
                Choose the tokens you want to provide liquidity for. You can
                select tokens on all supported networks.
              </p>
            </div>
            <div className={styles["pairContent"]}>
              <div className={styles["pairContent__row"]}>
                <div className={styles["pairContent__select"]}>
                  <CustomSelect
                    list={pairTokens}
                    selected={pairTokens[0]}
                  />
                </div>
                <div className={styles["pairContent__select"]}>
                  <CustomSelect
                    list={pairTokens2}
                    selected={pairTokens2[0]}
                  />
                </div>
              </div>
              <div className={styles["pairContent__foot"]}>
                <button type="button">
                  {listIcon} <b>Add a hock</b>
                </button>
                <button type="button">(Advanced) {infoIcon}</button>
              </div>
            </div>
            <div className={styles["pair__title"]}>
              <h6>Fee tier</h6>
              <p>
                The amount earned providing liquidity. Choose an amount that
                suits your risk tolerance and strategy.
              </p>
            </div>
            <div className={styles["fee"]}>
              <div className={styles["fee__content"]}>
                <div className={styles["fee__icon"]}>{arrangeIcon}</div>
                <div className={styles["fee__title"]}>
                  <h5>0.3% fee tier</h5>
                  <p>The % you will earn in fees</p>
                </div>
              </div>
              <div className={styles["fee__action"]}>
                <CustomSelect
                  styleType="primary"
                  list={positionList}
                  selected={positionList[0]}
                />
              </div>
            </div>
            <div className={styles["pair__foot"]}>
              <CustomButton title="Continue" styleType="secondary" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewPosition;
