import {
  ArrowDownToLine,
  ArrowUpFromLine,
  DollarSign,
  WalletCards,
} from "lucide-react";

type SummaryCardsProps = {
  totals: {
    sales: number;
    expenses: number;
    profit: number;
    balance: number;
  };
};

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);

const cards = [
  {
    key: "sales",
    title: "Vendas",
    subtitle: "Receita total",
    icon: ArrowDownToLine,
    color: "blue",
  },
  {
    key: "expenses",
    title: "Gastos",
    subtitle: "Despesas totais",
    icon: ArrowUpFromLine,
    color: "rose",
  },
  {
    key: "profit",
    title: "Lucro",
    subtitle: "Resultado líquido",
    icon: DollarSign,
    color: "emerald",
  },
  {
    key: "balance",
    title: "Saldo",
    subtitle: "Disponível em caixa",
    icon: WalletCards,
    color: "violet",
  },
] as const;

const colorClasses = {
  blue: "bg-blue-400/10 text-blue-300",
  rose: "bg-rose-400/10 text-rose-300",
  emerald: "bg-emerald-400/10 text-emerald-300",
  violet: "bg-violet-400/10 text-violet-300",
};

export default function SummaryCards({ totals }: SummaryCardsProps) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        const value = totals[card.key];

        return (
          <article key={card.title} className="stat-card group">
            <div className="flex items-start justify-between">
              <div
                className={`grid h-11 w-11 place-items-center rounded-2xl ${
                  colorClasses[card.color]
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>

              <span className="rounded-full bg-emerald-400/10 px-2 py-1 text-[10px] text-emerald-300">
                +12,4%
              </span>
            </div>

            <p className="mt-6 text-sm text-white/45">{card.subtitle}</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight">
              {formatCurrency(value)}
            </h2>

            <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/5">
              <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-300 transition-all duration-700 group-hover:w-3/4" />
            </div>

            <p className="mt-2 text-[11px] text-white/30">{card.title}</p>
          </article>
        );
      })}
    </section>
  );
}