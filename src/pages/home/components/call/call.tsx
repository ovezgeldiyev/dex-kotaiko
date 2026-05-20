import styles from "./call.module.scss";
import Content from "./components/content";
import Items from "./components/items";
import shadow from "@/assets/images/shadows/call.webp";
import { motion } from "framer-motion";
import type { Transition } from "framer-motion";

const fadeInLeft = (delay = 0) => ({
  initial: { opacity: 0, x: 15 },
  whileInView: {
    opacity: 1,
    x: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 20, delay } as Transition,
  },
});
const fadeInRight = (delay = 0) => ({
  initial: { opacity: 0, x: -15 },
  whileInView: {
    opacity: 1,
    x: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 20, delay } as Transition,
  },
});
const Call = () => {
  return (
    <div className={styles["call"]}>
      <div className={styles["call__shadow"]}>
        <img src={shadow} alt="shadow" />
      </div>
      <div className="auto__container big">
        <div className={styles["call__inner"]}>
          <motion.div
            {...fadeInRight(0.2)}
            className={styles["call__inner-content"]}
          >
            <Content />
          </motion.div>
          <motion.div
            {...fadeInLeft(0.2)}
            className={styles["call__inner-items"]}
          >
            <Items />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Call;
