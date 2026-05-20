import styles from "./invest.module.scss";
import Position from "./components/position";
import Pools from "./components/pools";
import NewPosition from "./components/new-position";
import CurrentPosition from "./components/current-position";
import { rewardPools, rewardPools2, topPools } from "@/constants/modul";
// import { ConnectWallet } from "@/components/connect-wallet";
// import { Profile } from "@/components/profile";

const Invest = () => {
  return (
    <>
      <div className={styles["invest"]}>
        <div className="auto__container uniq">
          <div className={styles["invest__inner"]}>
            <div className={styles["invest__inner-row"]}>
              <Position />
              <div className={styles["invest__col"]}>
                <Pools
                  title="Pools with rewards"
                  poolsData={rewardPools}
                  buttonText="Explore morepools"
                />
              </div>
            </div>
            <div className={styles["invest__inner-row"]}>
              <CurrentPosition />
              <div className={styles["invest__col"]}>
                <Pools
                  title="Top Performing Pools"
                  poolsData={rewardPools2}
                  buttonText="Explore more pools"
                />
                <Pools
                  title="Top Pools by TVL"
                  poolsData={topPools}
                  buttonText="Explore more pools"
                />
              </div>
            </div>
            <NewPosition />
          </div>
        </div>
      </div>
      {/* <ConnectWallet /> */}
      {/* <Profile /> */}
    </>
  );
};

export default Invest;
