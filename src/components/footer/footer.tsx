import { instagram, telegram, twitter, youtube } from "@/constants/SVG";
import styles from "./footer.module.scss";
import logo from "@/assets/images/logo-white.svg";
import { useTranslation } from "react-i18next"; 
import classNames from "classnames";

const Footer = () => {
  const { t, i18n } = useTranslation(); 

  return (
    <div
      className={classNames(styles["footer"], {
        [styles.es]: i18n.language === "es",
      })}
    >
      <div className="auto__container">
        <div className={styles["footer__inner"]}>
          <div className={styles["footer__inner-logo"]}>
            <img src={logo} alt="logo" />
          </div>
          <div className={styles["footer__inner-row"]}>
            <div className={styles["social"]}>
              <a href="#" aria-label="Instagram">
                {instagram}
              </a>
              <a href="#" aria-label="Twitter">
                {twitter}
              </a>
              <a href="#" aria-label="Telegram">
                {telegram}
              </a>
              <a href="#" aria-label="Youtube">
                {youtube}
              </a>
            </div>
            <div className={styles["footer__inner-links"]}>
              <a href="#" aria-label="Privacy Policy">
                {t("landing.footer.privacy_policy")}
              </a>
              <a href="#" aria-label="Help center">
                {t("landing.footer.help_center")}
              </a>
              <a href="#" aria-label="Contact us">
                {t("landing.footer.contact_us")}
              </a>
              <a href="#" aria-label="Ecosystem Document">
                {t("landing.footer.ecosystem_document")}
              </a>
            </div>
          </div>
          <div className={styles["footer__inner-copy"]}>
            <p>{t("landing.footer.copyright")}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export { Footer };
