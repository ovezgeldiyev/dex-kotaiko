import styles from "../invest.module.scss";
import { arrowBig, depositIcon, speakerIcon } from "@/constants/SVG";
import { CustomButton } from "@/components/custom-button";
import { rewardPools } from "@/constants/modul";
import type { IPoolsItem } from "@/constants/interface";
import classNames from "classnames";

interface PoolsProps {
  title?: string;
  poolsData?: IPoolsItem[];
  buttonText?: string;
}

const PoolsItem = ({ itemData }: { itemData: IPoolsItem }) => {
  return (
    <div className={styles["poolsItem"]}>
      <div className={styles["poolsItem__content"]}>
        <div className={styles["poolsItem__icon"]}>
          <span>
            <img src={itemData.fromTokenIcon} alt="token" />
          </span>
          <span>
            <img src={itemData.toTokenIcon} alt="token" />
          </span>
        </div>
        <div className={styles["poolsItem__title"]}>
          <h6>
            {itemData.fromToken} / {itemData.toToken}
          </h6>
          <div className={styles["poolsItem__tags"]}>
            <span>{itemData.protocol}</span>
            <span>{itemData.percentage}</span>
          </div>
        </div>
      </div>
      <div className={styles["poolsItem__info"]}>
        <h6>{itemData.apr}% APR</h6>
        <div
          className={classNames(
            styles["poolsItem__deposit"],
            itemData.blue ? styles["blue"] : ""
          )}
        >
          {itemData.deposit} {depositIcon}{" "}
        </div>
      </div>
    </div>
  );
};

const Pools = ({ 
  title = "Pools with rewards", 
  poolsData = rewardPools, 
  buttonText = "Explore more pools" 
}: PoolsProps) => {
  return (
    <div className={styles["pools"]}>
      <div className={styles["profile"]}>
        <span>{speakerIcon}</span>
        <h5>{title}</h5>
      </div>
      <div className={styles["pools__col"]}>
        {poolsData.map((item, index) => {
          return <PoolsItem itemData={item} key={index} />;
        })}
      </div>
      <div className={styles["pools__foot"]}>
        <CustomButton
          title={buttonText}
          icon={arrowBig}
          styleType="primary"
        />
      </div>
    </div>
  );
};

export default Pools;