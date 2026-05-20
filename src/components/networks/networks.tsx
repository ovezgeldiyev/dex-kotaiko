import { useState, useRef, useEffect } from "react";
import { checkCircle, chevronBig } from "@/constants/SVG";
import styles from "./networks.module.scss";
import networksIcon from "@/assets/images/networks/group.svg";
import { networkList } from "@/constants/modul";
import classNames from "classnames";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";

interface NetworkItem {
  icon: string;
  title: string;
  id: string;
}

const Networks = ({ with_label }: { with_label?: boolean }) => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedNetwork, setSelectedNetwork] = useState<NetworkItem | "all">(
    "all"
  );
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleNetworkSelect = (network: NetworkItem | "all") => {
    setSelectedNetwork(network);
    setIsOpen(false);
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div
      className={classNames(styles["network"], {
        [styles.active]: isOpen,
      })}
      ref={dropdownRef}
    >
      <div className={styles["selected"]} onClick={toggleDropdown}>
        {with_label ? (
          <>
            {selectedNetwork === "all" ? (
              <div className={styles["selected__item"]}>
                <img src={networksIcon} alt="networks" />
                <span>All</span>
              </div>
            ) : (
              <div className={styles["selected__item"]}>
                <img src={selectedNetwork.icon} alt="networks" />
                <span>{selectedNetwork.title}</span>
              </div>
            )}
          </>
        ) : (
          <>
            {selectedNetwork === "all" ? (
              <div className={styles["selected__icon"]}>
                <img src={networksIcon} alt="networks" />
              </div>
            ) : (
              <div className={styles["selected__icon"]}>
                <img src={selectedNetwork.icon} alt="networks" />
              </div>
            )}
          </>
        )}

        <span
          className={classNames(styles["chevron"], {
            [styles.active]: isOpen,
          })}
        >
          {chevronBig}
        </span>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            exit={{ opacity: 0, y: 20 }}
            className={styles["drop"]}
          >
            <div className={styles["drop__inner"]}>
              <div
                className={`${styles["drop__all"]} ${
                  selectedNetwork === "all" ? styles["active"] : ""
                }`}
                onClick={() => handleNetworkSelect("all")}
              >
                <div className={styles["drop__all-text"]}>
                  <img src={networksIcon} alt="networks" />
                  {t("swap.all_networks")}
                </div>
                {selectedNetwork === "all" && (
                  <span className={styles["checkmark"]}>{checkCircle}</span>
                )}
              </div>
              <div className={styles["list"]}>
                {networkList.map((item, index) => {
                  const isActive =
                    selectedNetwork !== "all" && selectedNetwork.id === item.id;
                  return (
                    <div
                      key={index}
                      className={`${styles["list__item"]} ${
                        isActive ? styles["active"] : ""
                      }`}
                      onClick={() => handleNetworkSelect(item)}
                    >
                      <img src={item.icon} alt="icon" />
                      <span className={styles["list__item-text"]}>
                        {item.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export { Networks };
