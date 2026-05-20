import styles from "../call.module.scss";
import { useTranslation } from "react-i18next"; 

const Content = () => {
  const { t } = useTranslation(); 

  return (
    <div className={styles["content"]}>
      <div className={styles["content__head"]}>
        <h3>
          <span>{t("landing.call.title_part1")}</span> {t("landing.call.title_part2")}
        </h3>
        <p>{t("landing.call.subtitle")}</p>
      </div>
      <div className={styles["content__box"]}>
        <p>{t("landing.call.description")}</p>
      </div>
    </div>
  );
};

export default Content;
