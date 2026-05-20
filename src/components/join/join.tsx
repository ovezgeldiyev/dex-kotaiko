import { envelopeIcon } from "@/constants/SVG";
import styles from "./join.module.scss";
import shadow from "@/assets/images/shadows/join.webp";
import logo from "@/assets/images/logo-white.svg";
import { useTranslation } from "react-i18next";
const Join = () => {
  const { t } = useTranslation();
  return (
    <div className={styles["join"]}>
      <div className={styles["join__shadow"]}>
        <img src={shadow} alt="shadow" />
      </div>
      <div className="auto__container big">
        <div className={styles["join__inner"]}>
          <div className={styles["join__inner-row"]}>
            <div className={styles["join__inner-icon"]}>{envelopeIcon}</div>
            <div className={styles["join__inner-text"]}>
              <p>{t("landing.join.email_label")}</p>
              <a href="mailto:info@kotaiproject.io">info@kotaiproject.io</a>
            </div>
          </div>
          <div className={styles["join__inner-logo"]}>
            <img src={logo} alt="logo" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Join;
