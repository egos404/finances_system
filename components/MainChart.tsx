"use client";

import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Transaction = {
  id: number;
  name: string;
  category: string;
  date: string;
  value: number;
  type: "Entrada" | "Saída";
};

type MainChartProps = {
  transactions: Transaction[];
};

const months = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

export default function MainChart({ transactions }: MainChartProps) {
  const [activePeriod, setActivePeriod] = useState("6M");

  const chartData = useMemo(() => {
    const base = months.map((month) => ({
      name: month,
      vendas: 0,
      gastos: 0,
      lucro: 0,
    }));

    transactions.forEach((transaction, index) => {
      const position = Math.min(index + 5, base.length - 1);

      if (transaction.type === "Entrada") {
        base[position].vendas += transaction.value;
      } else {
        base[position].gastos += transaction.value;
      }

      base[position].lucro = base[position].vendas - base[position].gastos;
    });

    base[5].vendas += 8500;
    base[5].gastos += 3200;
    base[5].lucro = base[5].vendas - base[5].gastos;

    base[6].vendas += 11200;
    base[6].gastos += 4600;
    base[6].lucro = base[6].vendas - base[6].gastos;

    base[7].vendas += 14800;
    base[7].gastos += 5800;
    base[7].lucro = base[7].vendas - base[7].gastos;

    return base;
  }, [transactions]);

  return (
    <section className="glass-card min-w-0 rounded-[32px] p-5 sm:p-6">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm text-white/45">Análise financeira</p>
          <h2 className="mt-1 text-2xl font-semibold">Vendas e lucros</h2>
          <p className="mt-2 text-xs text-white/35">
            Evolução dos seus principais indicadores.
          </p>
        </div>

        <div className="flex w-fit gap-1 rounded-xl bg-black/20 p-1">
          {["1M", "3M", "6M", "1A"].map((period) => (
            <button
              key={period}
              onClick={() => setActivePeriod(period)}
              className={[
                "rounded-lg px-3 py-1.5 text-xs transition",
                activePeriod === period
                  ? "bg-blue-500 text-white shadow-lg shadow-blue-500/20"
                  : "text-white/45 hover:text-white",
              ].join(" ")}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      <div className="h-[280px] min-w-0 rounded-[24px] bg-[#0b1020]/75 p-2 sm:h-[360px] sm:p-3">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 8, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="vendasGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4f8cff" stopOpacity={0.55} />
                <stop offset="100%" stopColor="#4f8cff" stopOpacity={0} />
              </linearGradient>

              <linearGradient id="gastosGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#f43f5e" stopOpacity={0} />
              </linearGradient>

              <linearGradient id="lucroGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22c55e" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="rgba(255,255,255,0.06)"
              vertical={false}
            />

            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "rgba(255,255,255,0.38)", fontSize: 11 }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "rgba(255,255,255,0.38)", fontSize: 11 }}
            />

            <Tooltip
              contentStyle={{
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 16,
                background: "#0b1020",
                color: "white",
              }}
              labelStyle={{ color: "rgba(255,255,255,0.65)" }}
              formatter={(value) => [`R$ ${value}`, ""]}
            />

            <Legend
              verticalAlign="top"
              align="right"
              iconType="circle"
              wrapperStyle={{
                fontSize: 11,
                color: "rgba(255,255,255,0.55)",
                paddingBottom: 20,
              }}
            />

            <Area
              type="monotone"
              dataKey="vendas"
              name="Vendas"
              stroke="#4f8cff"
              fill="url(#vendasGradient)"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 5 }}
            />

            <Area
              type="monotone"
              dataKey="gastos"
              name="Gastos"
              stroke="#f43f5e"
              fill="url(#gastosGradient)"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 5 }}
            />

            <Area
              type="monotone"
              dataKey="lucro"
              name="Lucro"
              stroke="#22c55e"
              fill="url(#lucroGradient)"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 5 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <ChartInfo title="Maior venda" value="R$ 14.800,00" color="blue" />
        <ChartInfo title="Maior gasto" value="R$ 5.800,00" color="rose" />
        <ChartInfo title="Margem média" value="60,8%" color="emerald" />
      </div>
    </section>
  );
}

function ChartInfo({
  title,
  value,
  color,
}: {
  title: string;
  value: string;
  color: "blue" | "rose" | "emerald";
}) {
  const colors = {
    blue: "bg-blue-400",
    rose: "bg-rose-400",
    emerald: "bg-emerald-400",
  };

  return (
    <div className="soft-card">
      <div className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${colors[color]}`} />
        <span className="text-xs text-white/45">{title}</span>
      </div>
      <p className="mt-2 text-lg font-semibold">{value}</p>
    </div>
  );
}