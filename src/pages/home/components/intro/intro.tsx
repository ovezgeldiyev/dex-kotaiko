import styles from "./intro.module.scss";
import { motion } from "framer-motion";
import icon1 from "@/assets/images/intro/icons/1.svg";
import icon2 from "@/assets/images/intro/icons/2.svg";
import icon3 from "@/assets/images/intro/icons/3.svg";
import icon4 from "@/assets/images/intro/icons/4.svg";
import icon5 from "@/assets/images/intro/icons/5.svg";
import classNames from "classnames";
import { SwapGroup } from "@/components/swap-group/swap-group";
import { useTranslation } from "react-i18next";
import AnimatedSVG from "./animated-svg";
const fadeInUp = (delay = 0) => ({
  initial: { opacity: 0, y: 15 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 20, delay },
  },
});
interface IBlinkIcon {
  src: string;
  alt: string;
}
const BlinkIcon = ({ src, alt }: IBlinkIcon) => {
  return (
    <span className={styles.iconWrapper}>
      <img src={src} alt={alt} className={styles.icon} />
    </span>
  );
};

const Intro = () => {
  const { t } = useTranslation();
  return (
    <div className={styles["intro"]}>
      <div className="auto__container">
        <div className={styles["intro__inner"]}>
          <div className={styles["intro__inner-title"]}>
            <motion.h1 {...fadeInUp(0.2)}>
              <b>{t("landing.hero.title_one")}</b> {t("landing.hero.title_two")}
              <span> {t("landing.hero.title_three")}</span>
            </motion.h1>
            <motion.p {...fadeInUp(0.4)}>{t("landing.hero.text")}</motion.p>
          </div>
          <div className={styles["intro__inner-col"]}>
            <div className={styles["intro__inner-shape"]}>
              <AnimatedSVG position="left" />
              <div className={styles["intro__inner-icons"]}>
                <BlinkIcon src={icon1} alt="token" />
                <BlinkIcon src={icon2} alt="token" />
                <BlinkIcon src={icon3} alt="token" />
                <BlinkIcon src={icon4} alt="token" />
                <BlinkIcon src={icon5} alt="token" />
              </div>
            </div>
            <div
              className={classNames(
                styles["intro__inner-shape"],
                styles["right"]
              )}
            >
              <AnimatedSVG position="right" />

              <div className={styles["intro__inner-icons"]}>
                <BlinkIcon src={icon5} alt="token" />
                <BlinkIcon src={icon3} alt="token" />
                <BlinkIcon src={icon4} alt="token" />
                <BlinkIcon src={icon1} alt="token" />
                <BlinkIcon src={icon2} alt="token" />
              </div>
            </div>
            <SwapGroup />

            <div className={styles["intro__inner-text"]}>
              <motion.p {...fadeInUp(0.4)}>{t("landing.hero.text")}</motion.p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Intro;
