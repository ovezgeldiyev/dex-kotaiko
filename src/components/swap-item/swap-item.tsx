import { useTranslation } from "react-i18next";
import { TokenSelect } from "../token-select";
import styles from "./swap-item.module.scss";
import type { ITokenItem } from "@/constants/interface";

interface SwapItemProps {
  label: string;
  balance: number;
  selectedToken: ITokenItem | null;
  onTokenSelect: (token: ITokenItem) => void;
  amount: string;
  onAmountChange: (amount: string) => void;
}

const SwapItem = ({
  label,
  balance,
  selectedToken,
  onTokenSelect,
  amount,
  onAmountChange,
}: SwapItemProps) => {
  const { t } = useTranslation();
  return (
    <div className={styles["item"]}>
      <div className={styles["item__action"]}>
        <p>{label}</p>
      </div>
      <div className={styles["item__row"]}>
        <div className={styles["item__select"]}>
          <TokenSelect
            selectedToken={selectedToken}
            onTokenSelect={onTokenSelect}
          />
        </div>
        <div className={styles["item__input"]}>
          <input
            type="text"
            placeholder="0"
            value={amount}
            onChange={(e) => onAmountChange(e.target.value)}
          />
        </div>
      </div>
      <div className={styles["item__action"]}>
        <p>
          {t("swap.balance")}: {balance}
        </p>
      </div>
    </div>
  );
};

export { SwapItem };
