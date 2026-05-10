import React from "react";
import Chart from "react-apexcharts";

export default function GrossVolumeGraph() {
  const options = {
    chart: { type: "area", toolbar: { show: false }, background: "transparent", sparkline: { enabled: false } },
    stroke: { width: 2.5, curve: "smooth", colors: ["#52c6a8"] },
    markers: { size: 0, hover: { size: 4 } },
    dataLabels: { enabled: false },
    fill: {
      type: "gradient",
      gradient: { shadeIntensity: 1, opacityFrom: 0.18, opacityTo: 0.0, stops: [0, 100], colorStops: [{ offset: 0, color: "#52c6a8", opacity: 0.18 }, { offset: 100, color: "#52c6a8", opacity: 0 }] },
    },
    tooltip: { theme: "dark", style: { fontFamily: "'DM Sans',sans-serif" } },
    xaxis: {
      categories: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
      labels: { style: { colors: "#7a8299", fontFamily: "'DM Sans',sans-serif", fontSize: "11px" } },
      axisBorder: { show: false }, axisTicks: { show: false },
    },
    yaxis: { labels: { style: { colors: "#7a8299", fontFamily: "'DM Sans',sans-serif", fontSize: "11px" }, formatter: v => `$${(v/1000).toFixed(0)}k` } },
    grid: { borderColor: "rgba(255,255,255,0.04)", strokeDashArray: 4 },
  };

  const series = [{ name: "Gross Volume", data: [18000,25000,22000,35000,28000,42000,38000,51000,45000,60000,55000,72000] }];

  return (
    <div className="glow-box rounded-2xl p-6" style={{ background: "rgba(13,17,32,0.8)" }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-syne font-bold text-white text-lg">Gross Volume</h2>
          <p className="text-xs mt-0.5" style={{ color: "var(--c-muted)", fontFamily: "'DM Sans',sans-serif" }}>Monthly transaction volume</p>
        </div>
        <div className="font-syne font-bold text-xl grad-text">$72,000</div>
      </div>
      <Chart options={options} series={series} type="area" height={220} />
    </div>
  );
}
