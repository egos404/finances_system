"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", vendas: 0, gastos: 0 },
  { name: "Fev", vendas: 0, gastos: 0 },
  { name: "Mar", vendas: 0, gastos: 0 },
  { name: "Abr", vendas: 0, gastos: 0 },
  { name: "Mai", vendas: 0, gastos: 0 },
  { name: "Jun", vendas: 0, gastos: 0 },
];

export default function Charts() {
  return (
    <div className="glass-card rounded-[28px] p-5 xl:h-[620px]">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-white/45">Visão geral</p>
          <h2 className="text-2xl font-semibold">Receitas e gastos</h2>
        </div>

        <div className="flex gap-2 text-xs text-white/60">
          <span className="rounded-full bg-white/5 px-3 py-1">1M</span>
          <span className="rounded-full bg-white/5 px-3 py-1">3M</span>
          <span className="rounded-full bg-blue-500/20 px-3 py-1 text-blue-200">6M</span>
        </div>
      </div>

      <div className="h-[320px] rounded-3xl bg-[#0b1020]/70 p-3">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="vendas" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4f8cff" stopOpacity={0.45} />
                <stop offset="95%" stopColor="#4f8cff" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gastos" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis dataKey="name" stroke="rgba(255,255,255,0.35)" />
            <YAxis stroke="rgba(255,255,255,0.35)" />
            <Tooltip
              contentStyle={{
                background: "#0b1020",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 16,
              }}
            />
            <Area
              type="monotone"
              dataKey="vendas"
              stroke="#4f8cff"
              fill="url(#vendas)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="gastos"
              stroke="#7c3aed"
              fill="url(#gastos)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        <div className="glass-card rounded-2xl p-4" />
        <div className="glass-card rounded-2xl p-4" />
        <div className="glass-card rounded-2xl p-4" />
      </div>
    </div>
  );
}