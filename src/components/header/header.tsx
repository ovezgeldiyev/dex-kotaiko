import { useEffect, useState } from "react";
import { CustomButton } from "../custom-button";
import styles from "./header.module.scss";
import logo from "@/assets/images/logo.svg";
import { Link, NavLink, useLocation } from "react-router-dom";
import classNames from "classnames";
import {
  dotsIcon,
  homeIcon,
  investIcon,
  marketIcon,
  plusIcon,
  searchIcon,
  searchIcon2,
  swapIcon,
} from "@/constants/SVG";
import { useTranslation } from "react-i18next";
import { SelectAddress } from "../select-address";
import { Modal } from "../modal";
import { SearchModal } from "../search-modal";
import { AnimatePresence } from "framer-motion";
import { ConnectWallet } from "../connect-wallet";
import { Profile } from "../profile";
import type { IConnectProps } from "@/constants/interface";
import { SideModal } from "../side-modal";
import { Settings } from "../settings";
import { Language } from "../language";
const Header = ({ connected, setConnected }: IConnectProps) => {
  const [menu, setMenu] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const location = useLocation();
  const [modal, setModal] = useState<string | null>(null);
  const { t } = useTranslation();

  useEffect(() => {
    document.body.classList.toggle("active", menu);
    return () => document.body.classList.remove("active");
  }, [menu]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMenu(false);
    document.body.classList.remove("active");
  }, [location]);

  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY >= 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { to: "/", label: `${t("nav.home")}`, icon: homeIcon },
    { to: "/swap", label: `${t("nav.swap")}`, icon: swapIcon },
    { to: "/market", label: `${t("nav.market")}`, icon: marketIcon },
    { to: "/invest", label: `${t("nav.invest")}`, icon: investIcon },
  ];
  useEffect(() => {
    if (modal !== null) {
      document.body.classList.add("hide-scroll");
    } else {
      document.body.classList.remove("hide-scroll");
    }
  }, [modal]);
  return (
    <>
      <header
        className={classNames(
          styles["header"],
          isSticky && styles["sticky"],
          menu && styles["active"]
        )}
      >
        <div className="auto__container ex">
          <div className={styles["header__inner"]}>
            <Link to="/" className={styles["header__inner-logo"]}>
              <img src={logo} alt="Company Logo" />
            </Link>

            <nav
              className={classNames(styles["nav"], menu && styles["active"])}
              onClick={(e) => {
                if (e.target === e.currentTarget) setMenu(false);
              }}
            >
              <div className={styles["nav__inner"]}>
                <ul className={styles["nav__inner-links"]}>
                  {navLinks.map((link) => (
                    <li key={link.to}>
                      <NavLink to={link.to}>
                        {link.icon}
                        {link.label}
                      </NavLink>
                    </li>
                  ))}
                  <div
                    className={styles["searchBtn"]}
                    onClick={() => setModal("search")}
                  >
                    <span>{searchIcon2}</span>
                    <p>{t("nav.search")}</p>
                  </div>
                </ul>
                <div
                  className={styles["search"]}
                  onClick={() => setModal("search")}
                >
                  <button type="button">{plusIcon}</button>
                  <input
                    type="search"
                    placeholder={t("nav.search_placeholder")}
                  />
                  <span>{searchIcon}</span>
                  <p>{t("nav.search")}</p>
                </div>
              </div>
            </nav>

            <div className={styles["header__inner-buttons"]}>
              {connected ? (
                <SelectAddress setModal={setModal} />
              ) : (
                <div className={styles["action"]}>
                  <div
                    className={styles["action__dot"]}
                    onClick={() => setModal("settings")}
                  >
                    {dotsIcon}
                  </div>
                  <CustomButton
                    title={t("nav.connect")}
                    styleType="primary"
                    onClick={() => {
                      setModal("connect");
                    }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {modal === "connect" && (
          <ConnectWallet setConnected={setConnected} setModal={setModal} />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {modal === "profile" && (
          <SideModal setModal={setModal}>
            <Profile setConnected={setConnected} setModal={setModal} />
          </SideModal>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {modal === "settings" && (
          <SideModal setModal={setModal}>
            <Settings connected={connected} setModal={setModal} />
          </SideModal>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {modal === "language" && (
          <SideModal setModal={setModal}>
            <Language setModal={setModal} />
          </SideModal>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {modal === "search" && (
          <Modal setModal={setModal} size="mid">
            <SearchModal />
          </Modal>
        )}
      </AnimatePresence>
    </>
  );
};

export { Header };
