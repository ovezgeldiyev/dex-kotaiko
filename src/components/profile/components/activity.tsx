import { profileActivityList, profileActivityList2 } from "@/constants/modul";
import styles from "../profile.module.scss";
import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface IActivity {
  id: string;
  title: string;
  text: string;
  date: string;
  tokenIcon?: string;
  network?: string;
  icon?: ReactNode;
}

interface IActivityItemProps {
  itemData: IActivity;
}

const ActivityItem = ({ itemData }: IActivityItemProps) => {
  return (
    <div className={styles["activityItem"]}>
      <div className={styles["activityItem__content"]}>
        <div className={styles["activityItem__icon"]}>
          {itemData.icon ? (
            itemData.icon
          ) : (
            <>
              <img src={itemData.tokenIcon} alt="icon" />
              {itemData.network && (
                <span>
                  <img src={itemData.network} alt="icon" />
                </span>
              )}
            </>
          )}
        </div>
        <div className={styles["activityItem__title"]}>
          <h6>{itemData.title}</h6>
          <p>{itemData.text}</p>
        </div>
      </div>
      <div className={styles["activityItem__info"]}>
        <h6>{itemData.date}</h6>
      </div>
    </div>
  );
};

const Activity = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      exit={{ opacity: 0 }}
      className={styles["activity"]}
    >
      <div className={styles["activityContent"]}>
        <div className={styles["activityContent__title"]}>
          <p>This week</p>
        </div>
        <div className={styles["activityContent__col"]}>
          {profileActivityList.map((item) => (
            <ActivityItem itemData={item} key={item.id} />
          ))}
        </div>
      </div>
      <div className={styles["activityContent"]}>
        <div className={styles["activityContent__title"]}>
          <p>This year</p>
        </div>
        <div className={styles["activityContent__col"]}>
          {profileActivityList2.map((item) => (
            <ActivityItem itemData={item} key={item.id} />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Activity;
