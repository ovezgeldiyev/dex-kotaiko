import { useEffect, useState } from "react";
import styles from "../market.module.scss";
import bg from "@/assets/images/market/info/bg.svg";

import { marketInfoList } from "@/constants/modul";
import type { IInfoItem } from "@/constants/interface";
import Slider from "react-slick";

const InfoItem = ({ itemData }: { itemData: IInfoItem }) => {
  return (
    <div className={styles["infoItem"]}>
      <div className={styles["infoItem__bg"]}>
        <img src={bg} alt="bg" />
      </div>
      <div className={styles["infoItem__content"]}>
        <div className={styles["infoItem__number"]}>{itemData.number}</div>
        <div className={styles["infoItem__title"]}>
          <h6>{itemData.title}</h6>
          <p>{itemData.text}</p>
        </div>
        <div className={styles["infoItem__icon"]}>{itemData.icon}</div>
        <div className={styles["infoItem__chart"]}>
          <img src={itemData.chart} alt="chart" />
        </div>
      </div>
    </div>
  );
};

const Info = () => {
  const [isMobile, setIsMobile] = useState<null | boolean>(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 1180);
    };
    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const settings = {
    dots: false,
    infinite: true,
    arrows: false,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div className={styles["info"]}>
      {!isMobile &&
        marketInfoList.map((item, index) => (
          <InfoItem itemData={item} key={index} />
        ))}

      {isMobile && (
        <Slider {...settings} className={styles["info__slider"]}>
          {marketInfoList.map((item, index) => (
            <InfoItem itemData={item} key={index} />
          ))}
        </Slider>
      )}
    </div>
  );
};

export default Info;
