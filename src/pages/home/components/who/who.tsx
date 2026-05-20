import type { IWhoItem } from "@/constants/interface";
import styles from "./who.module.scss";
import { getWhoList } from "@/constants/modul";
import { tickIcon } from "@/constants/SVG";
import { motion } from "framer-motion";
import shadow from "@/assets/images/shadows/who.webp";
import type { Transition } from "framer-motion";
import { useTranslation } from "react-i18next";

const fadeInUp = (delay = 0) => ({
  initial: { opacity: 0, y: 15 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 20,
      delay,
    } as Transition,
  },
});
const WhoItem = ({
  itemData,
  index,
}: {
  itemData: IWhoItem;
  index: number;
}) => {
  return (
    <motion.div {...fadeInUp(0.2 * index)} className={styles["item"]}>
      <div className={styles["item__icon"]}>{tickIcon}</div>
      <h4>{itemData.title}</h4>
      <p>{itemData.text}</p>
    </motion.div>
  );
};
const Who = () => {
  const { t } = useTranslation();
  const whoList = getWhoList(t);
  return (
    <div className={styles["who"]}>
      <div className={styles["who__bg"]}>
        <div className={styles["who__shadow"]}>
          <img src={shadow} alt="shadow" />
        </div>
      </div>

      <div className="auto__container">
        <motion.h3 {...fadeInUp(0.2)}>{t("landing.who.title")}</motion.h3>
        <div className={styles["who__inner"]}>
          <div className={styles["who__inner-row"]}>
            {whoList.map((item, index) => {
              return <WhoItem itemData={item} index={index} key={index} />;
            })}
          </div>
        </div>
        <motion.div {...fadeInUp(0.2)} className={styles["who__note"]}>
          <div className={styles["who__note-icon"]}></div>
          <p>{t("landing.who.note")}</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Who;
