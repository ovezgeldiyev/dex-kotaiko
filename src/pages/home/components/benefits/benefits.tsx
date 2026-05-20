import styles from "./benefits.module.scss";
import { motion } from "framer-motion";
import classNames from "classnames";
import { useTranslation } from "react-i18next";
import Slider from "react-slick";
import { tokenSlider } from "@/constants/modul";
const fadeInLeft = (delay = 0) => ({
  initial: { opacity: 0, x: 15 },
  whileInView: {
    opacity: 1,
    x: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 20, delay },
  },
});
const fadeIn = (delay = 0) => ({
  initial: { opacity: 0 },
  whileInView: {
    opacity: 1,
    transition: { type: "spring" as const, stiffness: 100, damping: 20, delay },
  },
});
const Benefits = () => {
  const settings = {
    dots: false,
    infinite: true,
    arrows: false,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    speed: 3000,
    cssEase: "linear",
    pauseOnHover: false,
    responsive: [
      {
        breakpoint: 540,
        settings: {
          slidesToShow: 3.6,
          slidesToScroll: 1,
        },
      },
    ],
  };
  const { t } = useTranslation();
  return (
    <div className={styles["benefits"]}>
      <div className="auto__container sm">
        <motion.h4 {...fadeInLeft(0.6)}>
          {t("landing.benefits.title")}
        </motion.h4>
        <div className={styles["benefits__inner"]}>
          <motion.div {...fadeIn(0.2)} className={styles["benefits__col"]}>
            <div className={classNames(styles["card"], styles["users"])}>
              <div className={styles["card__image"]}>
                <Slider {...settings} className={styles["card__slider"]}>
                  {tokenSlider.map((item, index) => {
                    return (
                      <div className={styles["cardToken"]} key={index}>
                        <img src={item.image} alt="token" />
                      </div>
                    );
                  })}
                </Slider>
              </div>
              <div className={styles["card__content"]}>
                <p>{t("landing.benefits.card1")}</p>
              </div>
            </div>{" "}
            <div className={classNames(styles["card"], styles["cards"])}>
              <div className={styles["card__image"]}>
                <span></span>
              </div>
              <div className={styles["card__content"]}>
                <p>{t("landing.benefits.card2")}</p>
              </div>
            </div>
          </motion.div>
          <motion.div {...fadeIn(0.4)} className={styles["benefits__col"]}>
            <div className={classNames(styles["card"], styles["list"])}>
              <div className={styles["card__image"]}>
                <span></span>
              </div>
              <div className={styles["card__content"]}>
                <p>{t("landing.benefits.card3")}</p>
              </div>
            </div>
            <div className={classNames(styles["card"], styles["shapes"])}>
              <div className={styles["card__image"]}></div>
              <div className={styles["card__content"]}>
                <p>{t("landing.benefits.card4")}</p>
              </div>
            </div>{" "}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Benefits;
