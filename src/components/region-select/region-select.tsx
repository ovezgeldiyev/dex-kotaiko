import styles from "./region-select.module.scss";
import { chevronBottom } from "@/constants/SVG";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Modal } from "../modal";
import classNames from "classnames";
import type { IRegionItem } from "@/constants/interface";
import { RegionList } from "../region-list";
import flag from "@/assets/images/regions/us.svg";
interface RegionSelectProps {
  size?: string;
  selectedRegion: IRegionItem | null;
  onRegionSelect: (region: IRegionItem) => void;
}

const RegionSelect = ({
  size,
  selectedRegion,
  onRegionSelect,
}: RegionSelectProps) => {
  const [modal, setModal] = useState<string | null>(null);

  const handleRegionSelect = (region: IRegionItem) => {
    onRegionSelect(region);
    setModal(null);
  };

  return (
    <div className={styles["region"]}>
      <div
        onClick={() => setModal("region-list")}
        className={classNames(styles["selected"], {
          [styles.sm]: size === "sm",
          [styles.med]: size === "med",
        })}
      >
        <div className={styles["selected__icon"]}>
          <img src={flag} alt="flag" />
        </div>
        {selectedRegion && (
          <div className={styles["selected__icon"]}>
            <img src={selectedRegion.icon} alt={selectedRegion.title} />
          </div>
        )}
        <span>{chevronBottom}</span>
      </div>

      <AnimatePresence>
        {modal === "region-list" && (
          <Modal setModal={setModal} title={"Select your region"}>
            <RegionList
              onRegionSelect={handleRegionSelect}
              selectedRegion={selectedRegion}
            />
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
};

export { RegionSelect };
