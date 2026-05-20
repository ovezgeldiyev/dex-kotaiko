import { useState } from "react";
import { closeBig, copyIcon, helpIcon, gridIcon } from "@/constants/SVG";
import styles from "../profile.module.scss";
import wallet from "@/assets/images/connect/wallet.svg";
import coinbase from "@/assets/images/connect/coinbase2.svg";
import metamask from "@/assets/images/connect/metamask.svg";

const Receive = ({ onClose }: { onClose?: () => void }) => {
  const shortAddress = "0xD0d3...8AA6";
  const fullAddress = "0xD0d3eFd6c52aBcd3e0913F4D1b2D938F8C8A8AA6";
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div className={styles["popup"]}>
      <div className={styles["popup__head"]}>
        <h5>Receive</h5>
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
        <div className={styles["popup__title"]}>
          <h5>Receive Crypto</h5>
          <p>
            Fund your wallet by transferring crypto from another wallet or
            account
          </p>
        </div>

        <div className={styles["popupItem"]}>
          <div className={styles["popupItem__content"]}>
            <div className={styles["popupItem__icon"]}>
              <img src={wallet} alt="icon" />
              <span>
                <img src={metamask} alt="icon" />
              </span>
            </div>
            <h6>{shortAddress}</h6>
          </div>
          <div className={styles["popupItem__actions"]}>
            <button type="button" onClick={handleCopy} title="Copy address">
              {copied && <span>Copied!</span>}
              {copyIcon}
            </button>
            <button type="button" title="Grid icon action">
              {gridIcon}
            </button>
          </div>
        </div>

        <div className={styles["popup__line"]}>
          <p>From an account</p>
        </div>

        <div className={styles["popupItem"]}>
          <div className={styles["popupItem__content"]}>
            <div className={styles["popupItem__icon"]}>
              <img src={coinbase} alt="icon" />
            </div>
            <h6>{shortAddress}</h6>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Receive;
