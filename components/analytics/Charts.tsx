"use client";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Stats } from "@/lib/stats";

const axis = { stroke: "#A19DA8", fontSize: 12, tickLine: false, axisLine: false };
const tooltip = { contentStyle: { background: "#17151C", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, color: "#F5F3F7" } };

function Empty() {
  return <p className="flex h-full items-center justify-center text-sm text-muted">No data for this period yet.</p>;
}

export function TrafficChart({ daily }: { daily: Stats["daily"] }) {
  return (
    <div className="h-72">
      {daily.length === 0 ? <Empty /> : (
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={daily} margin={{ left: -16, right: 8, top: 8 }}>
            <defs>
              <linearGradient id="views" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D7F45B" stopOpacity={0.35} /><stop offset="1" stopColor="#D7F45B" stopOpacity={0} /></linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis dataKey="day" {...axis} tickFormatter={(d: string) => d.slice(5)} />
            <YAxis {...axis} allowDecimals={false} />
            <Tooltip {...tooltip} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Area type="monotone" dataKey="views" name="Page views" stroke="#D7F45B" fill="url(#views)" strokeWidth={2} />
            <Area type="monotone" dataKey="visitors" name="Unique visitors" stroke="#91C83D" fill="transparent" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export function DownloadChart({ daily }: { daily: Stats["daily"] }) {
  return (
    <div className="h-64">
      {daily.length === 0 ? <Empty /> : (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={daily} margin={{ left: -16, right: 8, top: 8 }}>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis dataKey="day" {...axis} tickFormatter={(d: string) => d.slice(5)} />
            <YAxis {...axis} allowDecimals={false} />
            <Tooltip {...tooltip} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
            <Bar dataKey="downloads" name="Download clicks" fill="#D7F45B" radius={[6, 6, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
