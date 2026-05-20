import styles from "./token-select.module.scss";
import { chevronBottom } from "@/constants/SVG";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Modal } from "../modal";
import classNames from "classnames";
import { TokenList } from "../token-list";
import type { ITokenItem } from "@/constants/interface";
import { useTranslation } from "react-i18next";

interface TokenSelectProps {
  size?: string;
  selectedToken: ITokenItem | null;
  onTokenSelect: (token: ITokenItem) => void;
}

const TokenSelect = ({
  size,
  selectedToken,
  onTokenSelect,
}: TokenSelectProps) => {
  const [modal, setModal] = useState<string | null>(null);

  const handleTokenSelect = (token: ITokenItem) => {
    onTokenSelect(token);
    setModal(null); 
  };
  const { t } = useTranslation();
  return (
    <div className={styles["token"]}>
      <div
        onClick={() => setModal("token-list")}
        className={classNames(styles["selected"], {
          [styles.sm]: size === "sm",
          [styles.med]: size === "med",
        })}
      >
        {selectedToken ? (
          <>
            <div className={styles["selected__icon"]}>
              <img src={selectedToken.icon} alt={selectedToken.title} />
            </div>
            <p>{selectedToken.token}</p>
          </>
        ) : (
          <p className={styles["selected__placeholder"]}>{t("swap.select")}</p>
        )}
        <span>{chevronBottom}</span>
      </div>
      <AnimatePresence>
        {modal === "token-list" && (
          <Modal setModal={setModal} title={t("swap.select_token")}>
            <TokenList
              onTokenSelect={handleTokenSelect}
              selectedToken={selectedToken}
            />
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
};

export { TokenSelect };
