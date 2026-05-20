import { useState } from "react";
import styles from "./intro.module.scss";
import classNames from "classnames";
const AnimatedSVGPaths = ({ position }: { position: string }) => {
  const [durations] = useState(() =>
    Array(5)
      .fill(0)
      .map(() => Math.random() * 3 + 2)
  );

  // Original path data (with sharp corners as provided)
  const paths = [
    "M570 338.5H520.253C509.207 338.5 500.253 347.454 500.253 358.5V407.293C500.253 418.339 491.299 427.293 480.253 427.293H43.291",
    "M569.6 329.449H279.748C268.702 329.449 259.748 320.494 259.748 309.449V113.673C259.748 102.627 250.794 93.6729 239.748 93.6729H36.8789",
    "M569.198 320.397H450.907C439.861 320.397 430.907 311.443 430.907 300.397V158.932C430.907 147.886 421.953 138.932 410.907 138.932H2.00391",
    "M569.599 310.483H351.097C340.051 310.483 331.097 301.528 331.097 290.483V21C331.097 9.95433 322.143 1 311.097 1H0",
    "M568.797 301.432H26.4551",
  ];

  return (
    <div
      className={classNames(styles["animate"], {
        [styles.right]: position === "right",
      })}
    >
      <svg
        width="570"
        height="429"
        viewBox="0 0 570 429"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Base paths */}
        {paths.map((path, index) => (
          <path
            key={`base-${index}`}
            d={path}
            stroke="#012787"
            strokeWidth="2"
          />
        ))}

        {/* Animated drops as stroke segments */}
        {paths.map((path, index) => (
          <g key={`drop-${index}`}>
            <path
              d={path}
              fill="none"
              stroke="url(#paint0_linear_251_5662)"
              strokeWidth="1"
              strokeDasharray="40 1000"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="0"
                to="-1040"
                dur={`${durations[index]}s`}
                repeatCount="indefinite"
                calcMode="linear"
              />
            </path>
          </g>
        ))}

        <defs>
          <linearGradient
            id="paint0_linear_251_5662"
            x1="10.6657"
            y1="1.65527"
            x2="20.7079"
            y2="1.65527"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.0576923" stopColor="#012787" />
            <stop offset="0.528846" stopColor="#2B7FFF" />
            <stop offset="1" stopColor="#2B7FFF" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default AnimatedSVGPaths;
