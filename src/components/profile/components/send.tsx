import { useState, useRef, useEffect } from "react";
import { chevronBig, closeBig, helpIcon, swapIcon } from "@/constants/SVG";
import styles from "../profile.module.scss";
import eth from "@/assets/images/tokens/ethB.svg";
import usdc from "@/assets/images/tokens/usdc.svg";
import usdt from "@/assets/images/tokens/usdt.svg";

import FadeIn from "@/components/fade-in";

const tokens = [
  { symbol: "ETH", icon: eth, price: 2000 },
  { symbol: "USDC", icon: usdc, price: 1 },
  { symbol: "USDT", icon: usdt, price: 30000 },
];

const Send = ({ onClose }: { onClose?: () => void }) => {
  const [amount, setAmount] = useState("");
  const [address, setAddress] = useState("");
  const [selectedToken, setSelectedToken] = useState(tokens[0]);
  const [showTokenDropdown, setShowTokenDropdown] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const numericAmount = parseFloat(amount.replace(/[^0-9.]/g, "")) || 0;
  const converted = numericAmount / selectedToken.price;

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9.]/g, "");
    setAmount(val ? `$${val}` : "");
  };

  const getButtonText = () => {
    if (!numericAmount) return "Enter an amount";
    if (!address) return "Add shipping address";
    return "Send";
  };

  const isDisabled = !numericAmount || !address;

  const handleSend = () => {
    if (!isDisabled) {
      onClose?.();
    }
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setShowTokenDropdown(false);
      }
    };
    if (showTokenDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showTokenDropdown]);

  return (
    <FadeIn className={styles["popup"]}>
      <div className={styles["popup__head"]}>
        <h5>Select a Token</h5>
        <div className={styles["popup__side"]}>
          <button type="button" className={styles["popup__help"]}>
            {helpIcon}
            Get Help
          </button>
          <button
            type="button"
            className={styles["popup__close"]}
            onClick={onClose}
          >
            {closeBig}
          </button>
        </div>
      </div>

      <div className={styles["popup__body"]}>
        <div className={styles["popupMain"]}>
          <div className={styles["popupMain__input"]}>
            <input
              type="text"
              value={amount}
              placeholder="$0"
              onChange={handleAmountChange}
            />
          </div>
          <p>
            {converted
              ? `${converted.toFixed(6)} ${selectedToken.symbol}`
              : `0 ${selectedToken.symbol}`}{" "}
            {swapIcon}
          </p>
        </div>

        <div className={styles["popup__col"]}>
          <div
            ref={dropdownRef}
            className={`${styles["popupToken"]} ${
              showTokenDropdown ? styles["active"] : ""
            }`}
          >
            <div
              className={styles["popupToken__selected"]}
              onClick={() => setShowTokenDropdown(!showTokenDropdown)}
            >
              <div className={styles["popupToken__icon"]}>
                <img src={selectedToken.icon} alt="token" />
              </div>
              <div className={styles["popupToken__content"]}>
                <h6>{selectedToken.symbol}</h6>
                <p>Balance: 0 (&lt;$0.000000001)</p>
              </div>
              {chevronBig}
            </div>

            {showTokenDropdown && (
              <FadeIn className={styles["popupToken__dropdown"]}>
                {tokens.map((token) => (
                  <div
                    key={token.symbol}
                    className={styles["popupToken__option"]}
                    onClick={() => {
                      setSelectedToken(token);
                      setShowTokenDropdown(false);
                    }}
                  >
                    <span>
                      <img src={token.icon} alt="token" />
                    </span>
                    <h6>{token.symbol}</h6>
                  </div>
                ))}
              </FadeIn>
            )}
          </div>

          <div className={styles["popupShipping"]}>
            <h6>To</h6>
            <div className={styles["popupShipping__input"]}>
              <input
                type="text"
                placeholder="Wallet address or ENG name"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
          </div>

          <button
            type="button"
            className={styles["popup__submit"]}
            disabled={isDisabled}
            onClick={handleSend}
          >
            <span>{getButtonText()}</span>
          </button>
        </div>
      </div>
    </FadeIn>
  );
};

export default Send;
