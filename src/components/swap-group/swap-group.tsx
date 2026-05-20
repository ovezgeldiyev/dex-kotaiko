import { swapIcon } from "@/constants/SVG";
import { CustomButton } from "../custom-button";
import { SwapItem } from "../swap-item";
import styles from "./swap-group.module.scss";
import { useState } from "react";
import type { ITokenItem } from "@/constants/interface";
import { useTranslation } from "react-i18next";

const SwapGroup = ({ handleSubmit }: { handleSubmit?: () => void }) => {
  const { t } = useTranslation();
  const [sellToken, setSellToken] = useState<ITokenItem | null>(null);
  const [buyToken, setBuyToken] = useState<ITokenItem | null>(null);
  const [sellAmount, setSellAmount] = useState("");
  const [buyAmount, setBuyAmount] = useState("");

  const handleSwap = async () => {
    await new Promise((resolve) => setTimeout(resolve, 100));
    const tempToken = sellToken;
    setSellToken(buyToken);
    setBuyToken(tempToken);
    const tempAmount = sellAmount;
    setSellAmount(buyAmount);
    setBuyAmount(tempAmount);
  };

  const handleSellTokenSelect = (token: ITokenItem) => {
    setSellToken(token);
  };

  const handleBuyTokenSelect = (token: ITokenItem) => {
    setBuyToken(token);
  };

  const handleSellAmountChange = (amount: string) => {
    setSellAmount(amount);
  };

  const handleBuyAmountChange = (amount: string) => {
    setBuyAmount(amount);
  };

  return (
    <div className={styles["swap"]}>
      <div className={styles["swap__group"]}>
        <SwapItem
          label={t("swap.sell")}
          balance={sellToken?.balance || 0}
          selectedToken={sellToken}
          onTokenSelect={handleSellTokenSelect}
          amount={sellAmount}
          onAmountChange={handleSellAmountChange}
        />
        <button
          type="button"
          className={styles["swap__btn"]}
          onClick={handleSwap}
        >
          <span>{swapIcon}</span>
        </button>
        <SwapItem
          label={t("swap.buy")}
          balance={buyToken?.balance || 0}
          selectedToken={buyToken}
          onTokenSelect={handleBuyTokenSelect}
          amount={buyAmount}
          onAmountChange={handleBuyAmountChange}
        />
      </div>
      <div className={styles["swap__submit"]}>
        <CustomButton
          onClick={handleSubmit}
          title={t("swap.swap_coin")}
          styleType="primary"
        />
      </div>
    </div>
  );
};

export { SwapGroup };
