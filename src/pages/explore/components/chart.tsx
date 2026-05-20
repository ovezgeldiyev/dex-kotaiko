// src/components/Chart.tsx
import { useEffect, useState, useRef } from "react";
import styles from "../explore.module.scss";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  type ChartOptions,
  type ChartData,
  registerables as registerablesJS,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { CustomSelect } from "@/components/custom-select";
import { chartData } from "@/constants/modul";

ChartJS.register(
  ...registerablesJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

type SelectItem = {
  value: string;
  styleType?: string;
  icon?: string;
  [key: string]: any;
};
const chartList: SelectItem[] = [
  { id: "1", value: "Volume" },
  { id: "2", value: "Market Cap" },
];

export default function Chart() {
  const [selectedPeriod, setSelectedPeriod] = useState<string>("1D");
  const [selectedDataType, setSelectedDataType] = useState<SelectItem>(
    chartList[0]
  );
  const [data, setData] = useState<number[]>([]);
  const [labels, setLabels] = useState<string[]>([]);
  const chartRef = useRef<ChartJS<"bar">>(null);

  useEffect(() => {
    const periodData = chartData[selectedPeriod] || chartData["1D"];
    setLabels(periodData.labels);
    setData(
      selectedDataType.value === "Volume"
        ? periodData.volume
        : periodData.marketCap // Changed from 'difference' to 'marketCap'
    );
  }, [selectedPeriod, selectedDataType]);

  const handlePeriodChange = (period: string) => {
    setSelectedPeriod(period);
  };

  const handleSelectChange = (selected: SelectItem) => {
    setSelectedDataType(selected);
  };

  const options: ChartOptions<"bar"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      tooltip: { enabled: false },
      legend: { display: false },
    },
    scales: {
      y: {
        border: { display: false },
        position: "right",
        ticks: {
          callback: (val) =>
            typeof val === "number" && val > 1000
              ? `${(val / 1000).toFixed(1)}M` // Adjusted for larger market cap values
              : val,
          font: { family: "Instrument Sans", size: 12, lineHeight: "16px" },
          color: "#B5B6C0",
        },
        grid: { display: true, color: "#2E2F4B" },
      },
      x: {
        border: { display: false },
        ticks: {
          font: { family: "Instrument Sans", size: 12, lineHeight: "24px" },
          color: "#AEAEAE",
        },
        grid: { display: false },
      },
    },
  };

  const generateDataset = (dataSource: number[]): ChartData<"bar"> => ({
    labels,
    datasets: [
      {
        type: "bar",
        data: dataSource,
        backgroundColor: (context) => {
          const chart = context.chart;
          const { ctx, chartArea } = chart;
          if (!chartArea) return "#1F1F6550";
          const gradient = ctx.createLinearGradient(
            0,
            chartArea.top,
            0,
            chartArea.bottom
          );
          gradient.addColorStop(0, "#1F1F6550");
          gradient.addColorStop(1, "#00031850");
          return gradient;
        },
        borderColor: (context) => {
          const chart = context.chart;
          const { ctx, chartArea } = chart;
          if (!chartArea) return "#2251BD";
          const gradient = ctx.createLinearGradient(
            0,
            chartArea.top,
            0,
            chartArea.bottom
          );
          gradient.addColorStop(0, "#2251BD");
          gradient.addColorStop(1, "#0a2460ff");
          return gradient;
        },
        borderWidth: 1,
        barPercentage: 0.4,
        categoryPercentage: 0.5,
      },
    ],
  });

  return (
    <div className={styles["chart__outer"]}>
      <div className={styles["chart__action"]}>
        <div className={styles["chart__period"]}>
          {["1H", "1D", "1W", "1M", "1Y"].map((period) => (
            <button
              key={period}
              className={selectedPeriod === period ? styles["active"] : ""}
              type="button"
              onClick={() => handlePeriodChange(period)}
            >
              <span>{period}</span>
            </button>
          ))}
        </div>
        <div className={styles["chart__action-select"]}>
          <CustomSelect
            styleType="light"
            list={chartList}
            selected={selectedDataType}
            onChange={handleSelectChange}
            compareKey="id"
          />
        </div>
      </div>
      <div className={styles["chart"]}>
        <Bar ref={chartRef} options={options} data={generateDataset(data)} />
      </div>
    </div>
  );
}
