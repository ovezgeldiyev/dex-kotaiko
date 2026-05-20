import styles from "./region-list.module.scss";
import { checkLight } from "@/constants/SVG";
import classNames from "classnames";
import { regionList } from "@/constants/modul";
import type { IRegionItem } from "@/constants/interface";

interface RegionListProps {
  onRegionSelect: (region: IRegionItem) => void;
  selectedRegion: IRegionItem | null;
}

const RegionItem = ({
  itemData,
  isSelected,
  onSelect,
}: {
  itemData: IRegionItem;
  isSelected: boolean;
  onSelect: (item: IRegionItem) => void;
}) => {
  return (
    <div
      className={classNames(styles["item"], {
        [styles.selected]: isSelected,
      })}
      onClick={() => onSelect(itemData)}
    >
      <div className={styles["item__icon"]}>
        <img src={itemData.icon} alt={itemData.title} />
      </div>
      <div className={styles["item__title"]}>{itemData.title}</div>
      {isSelected && <div className={styles["item__check"]}>{checkLight}</div>}
    </div>
  );
};

const RegionList = ({ onRegionSelect, selectedRegion }: RegionListProps) => {
  return (
    <div className={styles["list"]}>
      {regionList.map((item) => (
        <RegionItem
          key={item.id}
          itemData={item}
          isSelected={selectedRegion?.id === item.id}
          onSelect={onRegionSelect}
        />
      ))}
    </div>
  );
};

export { RegionList };
