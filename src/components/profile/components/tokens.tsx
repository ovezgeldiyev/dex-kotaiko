import styles from "../profile.module.scss";
import { CustomSelect } from "@/components/custom-select";
import { profileTokenList, showList } from "@/constants/modul";
import { triangleTop } from "@/constants/SVG";
import { motion } from "framer-motion";

interface IToken {
  id: string;
  name: string;
  symbol: string;
  tokenIcon: string;
  network: string;
  amount: number;
  price: number;
  percentage: number;
}

interface ITokenItemProps {
  itemData: IToken;
}
const TokenItem = ({ itemData }: ITokenItemProps) => {
  return (
    <div className={styles["tokensItem"]}>
      <div className={styles["tokensItem__content"]}>
        <div className={styles["tokensItem__icon"]}>
          <img src={itemData.tokenIcon} alt={`${itemData.symbol} icon`} />
          <span>
            <img src={itemData.network} alt={`${itemData.symbol} network`} />
          </span>
        </div>
        <div className={styles["tokensItem__title"]}>
          <h6>
            {itemData.name} {itemData.symbol}
          </h6>
          <p>
            {itemData.amount.toFixed(2)} {itemData.symbol}
          </p>
        </div>
      </div>
      <div className={styles["tokensItem__info"]}>
        <h6>${itemData.price.toFixed(2)}</h6>
        <p className={itemData.percentage <= 0 ? styles["down"] : ""}>
          {triangleTop} {itemData.percentage.toFixed(2)}%
        </p>
      </div>
    </div>
  );
};

const Tokens = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      exit={{ opacity: 0 }}
      className={styles["tokens"]}
    >
      <div className={styles["tokens__col"]}>
        {profileTokenList.map((item) => (
          <TokenItem itemData={item} key={item.id} />
        ))}
      </div>
      <div className={styles["tokens__foot"]}>
        <p>Hidden (1)</p>
        <div className={styles["tokens__select"]}>
          <CustomSelect
            styleType="dark"
            list={showList}
            selected={showList[0]}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Tokens;
