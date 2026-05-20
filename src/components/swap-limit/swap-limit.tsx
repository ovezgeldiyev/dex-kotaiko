import styles from "./swap-limit.module.scss";
import ethToken from "@/assets/images/tokens/eth.svg";
import ethNet from "@/assets/images/networks/eth.svg";
import { doubleArrow } from "@/constants/SVG";
import { useState } from "react";
import classNames from "classnames";
import { useTranslation } from "react-i18next";
const limitList = [
  {
    id: "1",
    title: "Market",
  },
  {
    id: "2",
    number: 1,
  },
  {
    id: "3",
    number: 5,
  },
  {
    id: "4",
    number: 10,
  },
];
const SwapLimit = () => {
  const [active, setActive] = useState("1");
  const { t } = useTranslation();
  return (
    <div className={styles["item"]}>
      <div className={styles["item__action"]}>
        <div className={styles["item__action-label"]}>
          {t("swap.phrases.when")} 1
          <span>
            <img src={ethNet} alt="eth" />
            ETH
          </span>
          {t("swap.phrases.worth")}
        </div>
        <div className={styles["item__action-icon"]}>{doubleArrow}</div>
      </div>

      <div className={styles["item__row"]}>
        <div className={styles["item__token"]}>
          <img src={ethToken} alt="eth" />
          ETH
        </div>
        <div className={styles["item__input"]}>
          <input type="text" placeholder="0" />
        </div>
      </div>
      <div className={styles["item__limit"]}>
        {limitList.map((item, index) => {
          return (
            <span
              className={classNames(styles["button"], {
                [styles.active]: active === item.id,
              })}
              key={index}
              onClick={() => setActive(item.id)}
            >
              {item.title && item.title} {item.number && <>+{item.number}%</>}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export { SwapLimit };
