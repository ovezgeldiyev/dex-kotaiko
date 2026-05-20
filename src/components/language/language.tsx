import { arrowBig } from "@/constants/SVG";
import styles from "./language.module.scss";
import { useTranslation } from "react-i18next";
import i18n from "@/i18n";

const Language = ({
  setModal,
}: {
  setModal: (value: string | null) => void;
}) => {
  const { t } = useTranslation();
  const handleLanguageChange = (newLang: string) => {
    if (i18n.changeLanguage) {
      i18n.changeLanguage(newLang);
    }
    localStorage.setItem("preferredLang", newLang);
  };

  return (
    <div className={styles["settings"]}>
      <div className={styles["settings__inner"]}>
        <div className={styles["settings__top"]}>
          <button type="button" onClick={() => setModal("settings")}>
            {arrowBig}
          </button>
          <h4> {t("language")}</h4>
        </div>
        <div className={styles["settings__lang"]}>
          <button
            type="button"
            onClick={() => {
              handleLanguageChange("en");
            }}
          >
            {t("english")}
          </button>
          <button
            type="button"
            onClick={() => {
              handleLanguageChange("es");
            }}
          >
            {t("spanish")}
          </button>
          <button
            type="button"
            onClick={() => {
              handleLanguageChange("de");
            }}
          >
            {t("German")}
          </button>
          <button
            type="button"
            onClick={() => {
              handleLanguageChange("pt");
            }}
          >
            {t("portuguese")}
          </button>
        </div>
      </div>
    </div>
  );
};

export { Language };
