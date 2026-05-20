import { useEffect, useState, useRef } from "react";
import styles from "../market-detail.module.scss";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  LineElement,
  LineController,
  Title,
  Tooltip,
  Legend,
  type ChartOptions,
  type ChartData,
  registerables as registerablesJS,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(...registerablesJS);
ChartJS.register(
  CategoryScale,
  LinearScale,
  LineController,
  PointElement,
  BarElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler // Register the Filler plugin for area charts
);

export default function Chart() {
  const [data, setData] = useState<number[]>([]);
  const [labels, setLabels] = useState<string[]>([]);
  const chartRef = useRef<ChartJS<"line">>(null);

  useEffect(() => {
    setData([0.0, 123.0, 2222.0, 1242.0, 3422.0, 2134.0, 4200.0, 24.0]);
    setLabels([
      "Aug 7",
      "Aug 8",
      "Aug 9",
      "Aug 10",
      "Aug 11",
      "Aug 12",
      "Aug 13",
      "Aug 14",
    ]);
  }, []);

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      tooltip: {
        enabled: false,
      },
      legend: {
        display: false,
      },
    },
    elements: {
      point: {
        borderColor: "#ffffff",
        borderWidth: 0,
        hoverBorderWidth: 0,
      },
      line: {
        tension: 0.3,
      },
    },
    scales: {
      y: {
        border: { display: false },
        position: "right",
        ticks: {
          callback: (val) =>
            typeof val === "number" && val > 1000 ? val / 1000 + "k" : val,
          font: {
            family: "Instrument Sans",
            size: 12,
            lineHeight: "16px",
          },
          color: "#B5B6C0",
        },
        grid: {
          display: true,
          color: "#2F304D",
        },
      },
      x: {
        border: { display: false },
        ticks: {
          font: {
            family: "Instrument Sans",
            size: 12,
            lineHeight: "24px",
          },
          color: "#AEAEAE",
        },
        grid: {
          display: false,
        },
      },
    },
  };

  const generateDataset = (dataSource: number[]): ChartData<"line"> => ({
    labels,
    datasets: [
      {
        type: "line",
        data: dataSource,
        borderColor: "#2251BD",
        borderWidth: 2,
        pointBackgroundColor: "rgba(0,0,0,0)",
        pointBorderColor: "rgba(0,0,0,0)",
        pointRadius: 0,
        pointHoverRadius: 7,
        pointStyle: "rect",
        pointHoverBackgroundColor: "#000000",
        pointHoverBorderColor: "#ffffff",
        fill: true, // Enable filling area under the line
        backgroundColor: (context) => {
          const chart = context.chart;
          const { ctx, chartArea } = chart;

          if (!chartArea) {
            return undefined;
          }

          // Create gradient from the top of the chart area to the bottom
          const gradient = ctx.createLinearGradient(
            0,
            chartArea.top,
            0,
            chartArea.bottom
          );

          // Create a gradient that fades from blue to transparent
          gradient.addColorStop(0, "#1F1F6550");
          gradient.addColorStop(1, "#00031850");

          return gradient;
        },
      },
    ],
  });

  return (
    <div className={styles["chart"]}>
      <Line ref={chartRef} options={options} data={generateDataset(data)} />
    </div>
  );
}
