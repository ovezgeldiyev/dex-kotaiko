import { useState } from "react";
import { chevronRight } from "@/constants/SVG";
import { CustomButton } from "../custom-button";
import { TokenSelect } from "../token-select";
import styles from "./swap-buy.module.scss";
import type { ITokenItem, IRegionItem } from "@/constants/interface";
import { RegionSelect } from "../region-select";
import classNames from "classnames";
import { useTranslation } from "react-i18next";

const SwapBuy = ({
  handleSubmit,
}: {
  handleSubmit?: () => void;
}) => {
  const [selectedToken, setSelectedToken] = useState<ITokenItem | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<IRegionItem | null>(
    null
  );
  const [amount, setAmount] = useState<string>("");
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9.]/g, "");
    setAmount(val ? `$${val}` : "");
  };
  const { t } = useTranslation();

  return (
    <div className={styles["buy"]}>
      <div className={styles["buyMain"]}>
        <div className={styles["buyMain__head"]}>
          <p>{t("swap.phrases.buying")}</p>
          <RegionSelect
            selectedRegion={selectedRegion}
            onRegionSelect={setSelectedRegion}
            size="med"
          />
        </div>

        <div className={styles["buyMain__input"]}>
          <input
            type="text"
            value={amount}
            placeholder="$0"
            onChange={handleAmountChange}
          />
        </div>

        <div className={styles["buyMain__tabs"]}>
          <button
            type="button"
            className={classNames({
              [styles.active]: amount === "$100",
            })}
            onClick={() => setAmount("$100")}
          >
            <span>$100</span>
          </button>
          <button
            type="button"
            onClick={() => setAmount("$300")}
            className={classNames({
              [styles.active]: amount === "$300",
            })}
          >
            <span>$300</span>
          </button>
          <button
            type="button"
            onClick={() => setAmount("$1000")}
            className={classNames({
              [styles.active]: amount === "$1000",
            })}
          >
            <span>$1000</span>
          </button>
        </div>

        <div className={styles["buyMain__token"]}>
          <div className={styles["buyMain__token-select"]}>
            <TokenSelect
              selectedToken={selectedToken}
              onTokenSelect={setSelectedToken}
              size="med"
            />
          </div>
          <span>{chevronRight}</span>
        </div>
      </div>

      <div className={styles["buy__submit"]}>
        <CustomButton
          onClick={handleSubmit}
          title={"Swap Coin"}
          styleType="primary"
        />
      </div>
    </div>
  );
};

export { SwapBuy };
