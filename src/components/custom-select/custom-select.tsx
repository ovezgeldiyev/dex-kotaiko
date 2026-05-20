import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./custom-select.module.scss";
import classNames from "classnames";
import { chevronBig } from "@/constants/SVG";

type SelectItem = {
  value: string;
  styleType?: string;
  icon?: string;
  [key: string]: any;
};

const CustomSelect = ({
  selected = null,
  list,
  styleType,
  icon,
  compareKey = "value",
  onChange,
}: {
  styleType?: string;
  icon?: string;
  selected?: SelectItem | null;
  list: SelectItem[];
  compareKey?: string;
  onChange?: (selected: SelectItem) => void;
}) => {
  const wrapper = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);
  const [currentList, setCurrentList] = useState<SelectItem[]>(list);
  const [currentSelected, setCurrentSelected] = useState<SelectItem | null>(
    selected ?? null
  );

  const onClick = (item: SelectItem) => {
    setCurrentSelected(item);
    onChange?.(item);
    setActive(false);
  };

  const toggleActive = () => setActive(!active);

  useEffect(() => {
    setCurrentList(
      !currentSelected
        ? list
        : list.filter(
            (item) => item[compareKey] !== currentSelected[compareKey]
          )
    );
  }, [list, currentSelected, compareKey]);

  useEffect(() => {
    setCurrentSelected(selected ?? null);
  }, [selected]);

  useEffect(() => {
    const windowClick = (e: MouseEvent) => {
      if (wrapper.current && !wrapper.current.contains(e.target as Node)) {
        setActive(false);
      }
    };

    if (active) window.addEventListener("click", windowClick);
    return () => window.removeEventListener("click", windowClick);
  }, [active]);

  const hasIcon = Boolean(currentSelected?.icon || icon);

  return (
    <div
      className={classNames(styles["select"], {
        [styles.active]: active,
        [styles.dark]: styleType === "dark",
        [styles.primary]: styleType === "primary",
        [styles.sm]: hasIcon,
      })}
      ref={wrapper}
    >
      <div className={styles["select__selected"]} onClick={toggleActive}>
        {currentSelected?.icon && (
          <div className={styles["select__selected-icon"]}>
            <img src={currentSelected.icon} alt="" />
          </div>
        )}
        {currentSelected?.balance && (
          <div className={styles["select__selected-title"]}>
            {currentSelected.balance}
          </div>
        )}
        {currentSelected ? currentSelected.value : "---"}
        {chevronBig}
      </div>
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            exit={{ opacity: 0, y: 10 }}
            className={styles["select__options"]}
          >
            {currentList.map((item, index) => (
              <div
                className={classNames(styles["select__option"], {
                  [styles.sm]: item.icon,
                })}
                key={index}
                onClick={() => onClick(item)}
              >
                {item.icon && (
                  <div className={styles["select__option-icon"]}>
                    <img src={item.icon} alt="" />
                  </div>
                )}
                {item.value}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export { CustomSelect };
