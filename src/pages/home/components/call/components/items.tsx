import type { ICallItem } from "@/constants/interface";
import { getCallList } from "@/constants/modul";
import styles from "../call.module.scss";
import { CustomButton } from "@/components/custom-button";
import { useTranslation } from "react-i18next";
const Item = ({ itemData }: { itemData: ICallItem }) => {
  return (
    <div className={styles["item"]}>
      <div className={styles["item__icon"]}>
        <img src={itemData.icon} alt="icon" />
      </div>
      <div className={styles["item__text"]}>
        <span>{itemData.title}</span> {itemData.text}
      </div>
    </div>
  );
};
const Items = () => {
  const { t } = useTranslation();
  const callList = getCallList(t);

  return (
    <>
      <div className={styles["item__list"]}>
        {callList.map((item, index) => {
          return <Item itemData={item} key={index} />;
        })}
      </div>
      <div className={styles["action"]}>
        <CustomButton title={t("landing.call.button")} styleType="primary" />
        <p>{t("landing.call.footer_text")}</p>
      </div>
    </>
  );
};

export default Items;
