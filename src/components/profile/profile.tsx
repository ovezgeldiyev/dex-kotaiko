import { useState } from "react";
import {
  polygonIcon,
  powerIcon,
  receiveIcon,
  sendIcon,
  settingsNew,
  triangleTop,
} from "@/constants/SVG";
import styles from "./profile.module.scss";
import metamask from "@/assets/images/connect/metamask.svg";
import { CustomButton } from "../custom-button";
import Tokens from "./components/tokens";
import Nfts from "./components/nfts";
import Activity from "./components/activity";
import Send from "./components/send";
import Receive from "./components/receive";
import { Modal } from "../modal";

const Profile = ({
  setModal,
  setConnected,
}: {
  setModal: (value: string | null) => void;
  setConnected: (value: boolean) => void;
}) => {
  const [profileModal, setProfileModal] = useState<string | null>(null);
  const portalTarget = document.getElementById("popups");
  if (!portalTarget) {
    console.error("No element with ID 'popups' found in the DOM.");
    return null;
  }
  const [activeTab, setActiveTab] = useState<"tokens" | "nfts" | "activity">(
    "tokens"
  );
  return (
    <>
      <div className={styles["profile"]}>
        <div className={styles["profile__inner"]}>
          <div className={styles["profileTop"]}>
            <div className={styles["profileTop__icon"]}>
              {polygonIcon}
              <span>
                <img src={metamask} alt="metamask" />
              </span>
            </div>
            <div className={styles["profileTop__address"]}>0xD0....54841</div>
            <div className={styles["profileTop__balance"]}>
              <h3>$64.51</h3>
              {triangleTop}
              <p>$1.17 (1.84%)</p>
            </div>
            <div className={styles["profileTools"]}>
              <div className={styles["profileTools__inner"]}>
                <button
                  type="button"
                  className={styles["active"]}
                  onClick={() => setModal("settings")}
                >
                  <span>{settingsNew}</span>
                </button>
                <button
                  onClick={() => {
                    setModal(null);
                    setConnected(false);
                  }}
                  type="button"
                >
                  <span>{powerIcon}</span>
                </button>
              </div>
            </div>
          </div>
          <div className={styles["profile__content"]}>
            <div className={styles["profile__buttons"]}>
              <CustomButton
                title="Send"
                icon={sendIcon}
                styleType="primary"
                onClick={() => setProfileModal("send")}
              />
              <CustomButton
                title="Receive"
                icon={receiveIcon}
                styleType="primary"
                onClick={() => setProfileModal("receive")}
              />
            </div>

            <div className={styles["profile__tabs"]}>
              <button
                type="button"
                className={activeTab === "tokens" ? styles["active"] : ""}
                onClick={() => setActiveTab("tokens")}
              >
                <span>Tokens</span>
              </button>
              <button
                type="button"
                className={activeTab === "nfts" ? styles["active"] : ""}
                onClick={() => setActiveTab("nfts")}
              >
                <span>NFTs</span>
              </button>
              <button
                type="button"
                className={activeTab === "activity" ? styles["active"] : ""}
                onClick={() => setActiveTab("activity")}
              >
                <span>Activity</span>
              </button>
            </div>

            <div className={styles["profile__body"]}>
              {activeTab === "tokens" && <Tokens />}
              {activeTab === "nfts" && <Nfts />}
              {activeTab === "activity" && <Activity />}
            </div>
          </div>
        </div>
      </div>

      {profileModal === "send" && (
        <Modal setModal={setProfileModal}>
          <Send onClose={() => setProfileModal(null)} />
        </Modal>
      )}
      {profileModal === "receive" && (
        <Modal setModal={setProfileModal}>
          <Receive onClose={() => setProfileModal(null)} />
        </Modal>
      )}
    </>
  );
};

export { Profile };
