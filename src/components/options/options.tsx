import { useState, useRef, useEffect } from "react";
import styles from "./options.module.scss";
import {
  chevronBig,
  chevronRight,
  closeIcon,
  dashboardIcon,
} from "@/constants/SVG";
import FadeIn from "../fade-in";
import classNames from "classnames";
import { useTranslation } from "react-i18next";

const Options = ({
  setType,
  type,
}: {
  setType?: (value: string | null) => void;
  type?: string | null;
}) => {
  const [activeDrop, setActiveDrop] = useState<"none" | "main" | "settings">(
    "none"
  );
  const { t } = useTranslation();

  const wrapperRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setActiveDrop("none");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div
      className={classNames(styles["options"], {
        [styles.active]: activeDrop !== null,
      })}
      ref={wrapperRef}
    >
      <div className={styles["selected"]} onClick={() => setActiveDrop("main")}>
        <div className={styles["selected__inner"]}>
          <div className={styles["selected__icon"]}>{dashboardIcon}</div>
          <p>{t("options.options_title")}</p>
          <span>{chevronBig}</span>
        </div>
      </div>
      {activeDrop === "main" && (
        <FadeIn className={styles["drop"]}>
          <div className={styles["drop__inner"]}>
            <div className={styles["drop__head"]}>
              <p>{t("options.options_title")}</p>
              <button type="button" onClick={() => setActiveDrop("none")}>
                {closeIcon}
              </button>
            </div>
            <div className={styles["drop__list"]}>
              <button
                type="button"
                className={classNames({
                  [styles.active]: type === "swap",
                })}
                onClick={() => {
                  setType && setType("swap");
                  setActiveDrop("none");
                }}
              >
                {t("options.swap")}
              </button>
              <button
                type="button"
                className={classNames({
                  [styles.active]: type === "limit",
                })}
                onClick={() => {
                  setType && setType("limit");
                  setActiveDrop("none");
                }}
              >
                {t("options.limit")}
              </button>
              <button
                type="button"
                className={classNames({
                  [styles.active]: type === "buy",
                })}
                onClick={() => {
                  setType && setType("buy");
                  setActiveDrop("none");
                }}
              >
                {t("options.buy")}
              </button>
              <button
                type="button"
                className={classNames({
                  [styles.active]: type === "sell",
                })}
                onClick={() => {
                  setType && setType("sell");
                  setActiveDrop("none");
                }}
              >
                {t("options.sell")}
              </button>
              <button type="button" onClick={() => setActiveDrop("settings")}>
                {t("options.settings")}
              </button>
            </div>
          </div>
        </FadeIn>
      )}

      {activeDrop === "settings" && (
        <FadeIn className={classNames(styles["drop"], styles["big"])}>
          <div className={styles["drop__inner"]}>
            <div className={styles["drop__head"]}>
              <p className={styles["big"]}>Swap settings</p>
              <button type="button" onClick={() => setActiveDrop("main")}>
                {closeIcon}
              </button>
            </div>
            <div className={styles["settings"]}>
              <div className={styles["settings__row"]}>
                <p>Max Slippage</p>
                <div className={styles["settings__slippage"]}>
                  <button type="button">Auto</button>
                  <input type="text" defaultValue={"5.50"} />
                  <p>%</p>
                </div>
              </div>
              <div className={styles["settings__row"]}>
                <p>Swap Options</p>
                <div className={styles["settings__time"]}>
                  <input type="text" defaultValue={"30 Minutes"} />
                </div>
              </div>
              <div className={styles["settings__row"]}>
                <p>Trade Options</p>
                <div className={styles["settings__default"]}>
                  Default <span>{chevronRight}</span>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      )}
    </div>
  );
};

export { Options };
