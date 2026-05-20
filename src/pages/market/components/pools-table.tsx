import React from "react";
import styles from "../market.module.scss";
import { arrowBottom } from "@/constants/SVG";
import { poolsList } from "@/constants/modul";
import { useNavigate } from "react-router-dom";
interface PoolData {
  id: string;
  name: string;
  token1?: string;
  token2?: string;
  network?: string;
  protocol: string;
  feetier: string;
  tvl: string;
  poolApr: string;
  rewardApr?: string;
  rewardIcon?: string;
  volume1d: string;
  volume30d: string;
  volTvlRatio: string;
  symbol?: string;
}
const PoolsTable: React.FC = () => {
  return (
    <table className={styles["table"]}>
      <thead>
        <tr>
          <th>#</th>
          <th>Pool</th>
          <th>Protocol</th>
          <th>Fee tier</th>
          <th>
            <div className={styles["table__tvl"]}>
              {arrowBottom}
              TVL
            </div>
          </th>
          <th>Pool APR</th>
          <th>Reward APR</th>
          <th>1D vol</th>
          <th>30D vol</th>
          <th>1D vol/TVL</th>
        </tr>
      </thead>
      <tbody>
        {poolsList.map((item, index) => (
          <TableItem key={index} itemData={item} />
        ))}
      </tbody>
    </table>
  );
};

interface TableItemProps {
  itemData: PoolData;
}

const TableItem: React.FC<TableItemProps> = ({ itemData }) => {
  const navigate = useNavigate();
  return (
    <tr onClick={() => navigate("/explore")}>
      <td>{String(itemData.id).padStart(2, "0")}</td>
      <td>
        <div className={styles["tableProfile"]}>
          <div className={styles["tableProfile__icon"]}>
            {itemData.network && (
              <div className={styles["tableProfile__network"]}>
                <img src={itemData.network} alt="network" />
              </div>
            )}
            <div className={styles["tableProfile__swap"]}>
              <span>
                <img src={itemData.token1} alt="token" />
              </span>
              <span>
                <img src={itemData.token2} alt="token" />
              </span>
            </div>
          </div>
          <div className={styles["tableProfile__name"]}>
            <h6>{itemData.name}</h6>
            {itemData.symbol && <p>{itemData.symbol}</p>}
          </div>
        </div>
      </td>
      <td>{itemData.protocol}</td>
      <td>{itemData.feetier}</td>
      <td>{itemData.tvl}</td>
      <td>{itemData.poolApr}</td>
      <td>
        {itemData.rewardApr ? (
          <div className={styles["table__reward"]}>
            + <p> {itemData.rewardApr}</p>
            <span>
              <img src={itemData.rewardIcon} alt="icon" />
            </span>
          </div>
        ) : (
          "-"
        )}
      </td>
      <td>{itemData.volume1d}</td>
      <td>{itemData.volume30d}</td>
      <td>{itemData.volTvlRatio}</td>
    </tr>
  );
};

export default PoolsTable;
