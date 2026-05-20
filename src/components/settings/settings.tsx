import { useState } from "react";
import {
  arrowBig,
  chevronRight,
  moonIcon,
  sunIcon,
  toggleCheck,
} from "@/constants/SVG";
import styles from "./settings.module.scss";

const Settings = ({
  setModal,
  connected,
}: {
  setModal: (value: string | null) => void;
  connected: boolean;
}) => {
  const [theme, setTheme] = useState<"auto" | "sun" | "moon">("moon");
  return (
    <div className={styles["settings"]}>
      <div className={styles["settings__inner"]}>
        <div className={styles["settings__top"]}>
          <button
            type="button"
            onClick={() => {
              if (!connected) {
                setModal(null);
              } else {
                setModal("profile");
              }
            }}
          >
            {arrowBig}
          </button>
          <h4>Setting</h4>
        </div>
        <div className={styles["settings__col"]}>
          <div className={styles["settingsItem"]}>
            <div className={styles["settingsItem__title"]}>
              <h6>Theme</h6>
            </div>
            <div className={styles["theme"]}>
              <div className={styles["theme__inner"]}>
                <button
                  type="button"
                  className={theme === "auto" ? styles["active"] : ""}
                  onClick={() => setTheme("auto")}
                >
                  <span>Auto</span>
                </button>
                <button
                  type="button"
                  className={theme === "sun" ? styles["active"] : ""}
                  onClick={() => setTheme("sun")}
                >
                  <span>{sunIcon}</span>
                </button>
                <button
                  type="button"
                  className={theme === "moon" ? styles["active"] : ""}
                  onClick={() => setTheme("moon")}
                >
                  <span>{moonIcon}</span>
                </button>
              </div>
            </div>
          </div>

          <div className={styles["settingsItem"]}>
            <div className={styles["settingsItem__title"]}>
              <h6>Local currency</h6>
            </div>
            <div className={styles["settingsItem__button"]}>
              Default {chevronRight}
            </div>
          </div>

          <div
            className={styles["settingsItem"]}
            onClick={() => setModal("language")}
          >
            <div className={styles["settingsItem__title"]}>
              <h6>Language</h6>
            </div>
            <div className={styles["settingsItem__button"]}>
              English {chevronRight}
            </div>
          </div>
          {connected && (
            <>
              <div className={styles["settingsItem"]}>
                <div className={styles["settingsItem__title"]}>
                  <h6>Portfolio Balance</h6>
                </div>
                <div className={styles["settingsItem__button"]}>
                  {chevronRight}
                </div>
              </div>

              <label className={styles["settingsItem"]}>
                <div className={styles["settingsItem__title"]}>
                  <h6>Portfolio Balance</h6>
                </div>
                <div className={styles["toggle"]}>
                  <input type="checkbox" />
                  <div className={styles["toggle__box"]}>
                    <span>{toggleCheck}</span>
                  </div>
                </div>
              </label>

              <label className={styles["settingsItem"]}>
                <div className={styles["settingsItem__title"]}>
                  <h6>Portfolio Balance</h6>
                  <p>
                    We use anonymized data to enhance your experience with
                    Uniswap Labs products.
                  </p>
                </div>
                <div className={styles["toggle"]}>
                  <input type="checkbox" />
                  <div className={styles["toggle__box"]}>
                    <span>{toggleCheck}</span>
                  </div>
                </div>
              </label>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export { Settings };
