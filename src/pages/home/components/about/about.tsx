import styles from "./about.module.scss";
import { motion } from "framer-motion";
import shadow from "@/assets/images/shadows/about.webp";
import type { Transition } from "framer-motion";
import { useTranslation } from "react-i18next";

const fadeInLeft = (delay = 0) => ({
  initial: { opacity: 0, x: 15 },
  whileInView: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 20,
      delay,
    } as Transition,
  },
});

const About = () => {
  const { t } = useTranslation();
  return (
    <>
      <div className={styles["about"]}>
        <div className="auto__container">
          <div className={styles["about__inner"]}>
            <div className={styles["about__inner-shadow"]}>
              <img src={shadow} alt="shadow" />
            </div>
            <div className={styles["about__inner-row"]}>
              <div className={styles["about__inner-image"]}>
                <span></span>
              </div>
              <div className={styles["about__inner-content"]}>
                <div className={styles["about__inner-text"]}>
                  <motion.h2 {...fadeInLeft(0.2)}>
                    {t("landing.about.title")}
                  </motion.h2>
                  <motion.p {...fadeInLeft(0.2)}>
                    {t("landing.about.description")}
                  </motion.p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
