"use client";

import { useState } from "react";
import type { DataChartConfig } from "@/data/portfolio";

interface MiniDataChartProps {
  chart: DataChartConfig;
}

export function MiniDataChart({ chart }: MiniDataChartProps) {
  const [mode, setMode] = useState<"compare" | "residual">("compare");
  const [activeIndex, setActiveIndex] = useState<number>(4);

  const width = 360;
  const height = 148;
  const padX = 22;
  const padTop = 14;
  const padBottom = 26;
  const plotW = width - padX * 2;
  const plotH = height - padTop - padBottom;

  const maxVal = Math.max(
    ...chart.series.flatMap((d) => [d.actual, d.predicted]),
    90
  );
  const minVal = 40;
  const range = maxVal - minVal;

  const getX = (index: number) =>
    padX + (index / (chart.series.length - 1)) * plotW;

  const getY = (val: number) =>
    padTop + plotH - ((val - minVal) / range) * plotH;

  const actualPath = chart.series
    .map((d, i) => `${i === 0 ? "M" : "L"} ${getX(i).toFixed(1)} ${getY(d.actual).toFixed(1)}`)
    .join(" ");

  const predictedPath = chart.series
    .map(
      (d, i) =>
        `${i === 0 ? "M" : "L"} ${getX(i).toFixed(1)} ${getY(d.predicted).toFixed(1)}`
    )
    .join(" ");

  const activePoint = chart.series[activeIndex] ?? chart.series[0];
  const zeroY = padTop + plotH / 2;

  return (
    <div className="mt-5 border border-[#E2DFD7] bg-[#FAF9F6] p-4">
      {/* Header & Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2DFD7] pb-3">
        <div>
          <p className="font-mono text-[10px] tracking-wider text-[#82807A] uppercase">
            {chart.title}
          </p>
          <p className="mt-1 font-mono text-xs font-medium text-[#141413]">
            {activePoint.label}: Aktual {activePoint.actual}
            {chart.unit} · Prediksi {activePoint.predicted}
            {chart.unit}
            <span
              className={`ml-2 ${
                activePoint.residual >= 0 ? "text-[#2A4D3E]" : "text-[#D95D39]"
              }`}
            >
              ({activePoint.residual >= 0 ? "+" : ""}
              {activePoint.residual.toFixed(1)})
            </span>
          </p>
        </div>

        <div className="flex border border-[#E2DFD7] bg-[#F1EFEA] p-0.5 font-mono text-[10px]">
          <button
            type="button"
            onClick={() => setMode("compare")}
            className={`cursor-pointer px-2 py-1 uppercase transition-colors ${
              mode === "compare"
                ? "bg-[#141413] text-[#FAF9F6]"
                : "text-[#5C5B57] hover:text-[#141413]"
            }`}
          >
            Forecast
          </button>
          <button
            type="button"
            onClick={() => setMode("residual")}
            className={`cursor-pointer px-2 py-1 uppercase transition-colors ${
              mode === "residual"
                ? "bg-[#141413] text-[#FAF9F6]"
                : "text-[#5C5B57] hover:text-[#141413]"
            }`}
          >
            Residual
          </button>
        </div>
      </div>

      {/* Interactive SVG Canvas */}
      <div className="mt-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label={chart.title}
        >
          {/* Subtle Horizontal Grid */}
          {[0, 0.5, 1].map((step) => {
            const y = padTop + step * plotH;
            return (
              <line
                key={step}
                x1={padX}
                x2={width - padX}
                y1={y}
                y2={y}
                stroke="#E2DFD7"
                strokeDasharray="2 3"
              />
            );
          })}

          {mode === "compare" ? (
            <>
              <path
                d={actualPath}
                fill="none"
                stroke="#141413"
                strokeWidth="2"
              />
              <path
                d={predictedPath}
                fill="none"
                stroke="#D95D39"
                strokeWidth="1.75"
                strokeDasharray="4 3"
              />
              {chart.series.map((point, index) => {
                const x = getX(index);
                const yActual = getY(point.actual);
                const yPred = getY(point.predicted);
                const isSelected = index === activeIndex;

                return (
                  <g
                    key={point.label}
                    className="cursor-pointer"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                  >
                    {isSelected && (
                      <line
                        x1={x}
                        x2={x}
                        y1={padTop}
                        y2={padTop + plotH}
                        stroke="#C9C4B8"
                        strokeWidth="1"
                      />
                    )}
                    <rect
                      x={x - 16}
                      y={padTop}
                      width={32}
                      height={plotH + 20}
                      fill="transparent"
                    />
                    <circle
                      cx={x}
                      cy={yActual}
                      r={isSelected ? 4.2 : 2.8}
                      fill="#141413"
                    />
                    <circle
                      cx={x}
                      cy={yPred}
                      r={isSelected ? 4 : 2.5}
                      fill="#FAF9F6"
                      stroke="#D95D39"
                      strokeWidth="1.75"
                    />
                    <text
                      x={x}
                      y={height - 6}
                      textAnchor="middle"
                      className="fill-[#5C5B57] font-mono text-[10px]"
                      fontWeight={isSelected ? "600" : "400"}
                    >
                      {point.label}
                    </text>
                  </g>
                );
              })}
            </>
          ) : (
            <>
              <line
                x1={padX}
                x2={width - padX}
                y1={zeroY}
                y2={zeroY}
                stroke="#141413"
                strokeWidth="1"
              />
              {chart.series.map((point, index) => {
                const x = getX(index);
                const barH = Math.abs(point.residual) * 14;
                const y = point.residual >= 0 ? zeroY - barH : zeroY;
                const isSelected = index === activeIndex;

                return (
                  <g
                    key={point.label}
                    className="cursor-pointer"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                  >
                    <rect
                      x={x - 16}
                      y={padTop}
                      width={32}
                      height={plotH + 20}
                      fill="transparent"
                    />
                    <rect
                      x={x - 8}
                      y={y}
                      width={16}
                      height={barH}
                      fill={point.residual >= 0 ? "#2A4D3E" : "#D95D39"}
                      opacity={isSelected ? 1 : 0.72}
                    />
                    <text
                      x={x}
                      y={height - 6}
                      textAnchor="middle"
                      className="fill-[#5C5B57] font-mono text-[10px]"
                      fontWeight={isSelected ? "600" : "400"}
                    >
                      {point.label}
                    </text>
                  </g>
                );
              })}
            </>
          )}
        </svg>
      </div>

      {/* Legend & Model KPIs */}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2DFD7] pt-3">
        <div className="flex items-center gap-4 font-mono text-[10px] text-[#5C5B57]">
          {mode === "compare" ? (
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-3 bg-[#141413]" /> Aktual
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-3 border-t-2 border-dashed border-[#D95D39]" />{" "}
                Prediksi
              </span>
            </>
          ) : (
            <span className="text-[#82807A]">
              Selisih Aktual − Prediksi (k pax)
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-3">
          {chart.metrics.map((metric) => (
            <div key={metric.label} className="font-mono text-[10px]">
              <span className="text-[#82807A]">{metric.label}: </span>
              <span className="font-medium text-[#141413]">{metric.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
