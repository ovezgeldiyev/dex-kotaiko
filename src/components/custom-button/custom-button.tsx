import classNames from "classnames";
import styles from "./custom-button.module.scss";
import type { MouseEventHandler, ReactNode } from "react";
const CustomButton = ({
  styleType,
  title,
  type,
  icon,
  onClick,
  disabled,
}: {
  styleType?: string;
  title?: string;
  icon?: ReactNode;
  type?: "button" | "submit" | "reset" | undefined;
  onClick?: MouseEventHandler<HTMLButtonElement> | undefined;
  disabled?: boolean;
}) => {
  return (
    <button
      onClick={onClick}
      className={classNames(styles["button"], {
        [styles.primary]: styleType === "primary",
        [styles.secondary]: styleType === "secondary",
        [styles.dark]: styleType === "dark",
        [styles.disabled]: disabled,
      })}
      type={type}
    >
      <span>{title} {icon} </span>
    </button>
  );
};
export { CustomButton }; 
