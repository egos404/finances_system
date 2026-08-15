"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  DollarSign,
  Menu,
  Plus,
  TrendingUp,
  X,
} from "lucide-react";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import SummaryCards from "./SummaryCards";
import MainChart from "./MainChart";

type TransactionType = "Entrada" | "Saída";

type Transaction = {
  id: number;
  name: string;
  category: string;
  date: string;
  value: number;
  type: TransactionType;
};

const initialTransactions: Transaction[] = [
  {
    id: 1,
    name: "Venda online",
    category: "Vendas",
    date: "Hoje",
    value: 1890,
    type: "Entrada",
  },
  {
    id: 2,
    name: "Pagamento fornecedor",
    category: "Operacional",
    date: "Ontem",
    value: 430,
    type: "Saída",
  },
  {
    id: 3,
    name: "Venda loja física",
    category: "Vendas",
    date: "12 Ago",
    value: 3250,
    type: "Entrada",
  },
  {
    id: 4,
    name: "Conta de energia",
    category: "Contas",
    date: "10 Ago",
    value: 310,
    type: "Saída",
  },
];

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [period, setPeriod] = useState("6 meses");
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [transactions, setTransactions] =
    useState<Transaction[]>(initialTransactions);
  const [modalOpen, setModalOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const [form, setForm] = useState({
    name: "",
    category: "Vendas",
    value: "",
    type: "Entrada" as TransactionType,
  });

  const totals = useMemo(() => {
    const sales = transactions
      .filter((item) => item.type === "Entrada")
      .reduce((total, item) => total + item.value, 0);

    const expenses = transactions
      .filter((item) => item.type === "Saída")
      .reduce((total, item) => total + item.value, 0);

    return {
      sales,
      expenses,
      profit: sales - expenses,
      balance: 58900 + sales - expenses,
    };
  }, [transactions]);

  useEffect(() => {
    if (!notice) return;

    const timer = setTimeout(() => {
      setNotice("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [notice]);

  function handleSectionChange(section: string) {
    setActiveSection(section);
    setSidebarOpen(false);

    if (section !== "Dashboard") {
      setNotice(`${section} selecionado. Esta área está pronta para expansão.`);
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const numericValue = Number(form.value.replace(",", "."));

    if (!form.name || !numericValue || numericValue <= 0) {
      setNotice("Preencha o nome e um valor válido.");
      return;
    }

    const newTransaction: Transaction = {
      id: Date.now(),
      name: form.name,
      category: form.category,
      date: "Agora",
      value: numericValue,
      type: form.type,
    };

    setTransactions((current) => [newTransaction, ...current]);
    setForm({
      name: "",
      category: "Vendas",
      value: "",
      type: "Entrada",
    });
    setModalOpen(false);
    setNotice("Lançamento adicionado com sucesso.");
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#050816] text-white">
      <div className="relative min-h-screen lg:grid lg:grid-cols-[280px_1fr]">
        <div className="dashboard-glow dashboard-glow-one" />
        <div className="dashboard-glow dashboard-glow-two" />

        <div
          className={[
            "fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition lg:hidden",
            sidebarOpen ? "visible opacity-100" : "invisible opacity-0",
          ].join(" ")}
          onClick={() => setSidebarOpen(false)}
        />

        <aside
          className={[
            "fixed inset-y-0 left-0 z-50 w-[280px] transform transition-transform duration-300 lg:static lg:block lg:translate-x-0",
            sidebarOpen ? "translate-x-0" : "-translate-x-full",
          ].join(" ")}
        >
          <div className="h-full overflow-y-auto bg-[#070b1a] p-5">
            <div className="mb-5 flex justify-end lg:hidden">
              <button
                className="icon-btn"
                onClick={() => setSidebarOpen(false)}
                aria-label="Fechar menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <Sidebar
              activeSection={activeSection}
              onSectionChange={handleSectionChange}
            />
          </div>
        </aside>

        <section className="relative z-10 min-w-0 p-4 sm:p-6 lg:p-8">
          <div className="flex items-center gap-3 lg:hidden">
            <button
              className="icon-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Abrir menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="font-semibold">Finance Pro</span>
          </div>

          <Topbar
            profileOpen={profileOpen}
            onProfileClick={() => setProfileOpen((current) => !current)}
            onThemeMessage={setNotice}
          />

          {profileOpen && (
            <div className="relative z-30 ml-auto mt-3 max-w-xs rounded-2xl border border-white/10 bg-[#10182b] p-4 shadow-2xl">
              <div className="flex items-center gap-3">
                <img
                  src="https://i.pravatar.cc/100?img=12"
                  alt="Foto de perfil"
                  className="h-12 w-12 rounded-2xl object-cover"
                />
                <div>
                  <p className="font-semibold">Estevão Oliveira</p>
                  <p className="text-xs text-white/45">
                    administrador@empresa.com
                  </p>
                </div>
              </div>

              <button
                onClick={() => setNotice("Perfil selecionado.")}
                className="mt-4 w-full rounded-xl bg-white/5 px-3 py-2 text-left text-sm text-white/70 hover:bg-white/10"
              >
                Gerenciar perfil
              </button>
            </div>
          )}

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm text-white/45">{activeSection}</p>
              <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
                Olá, Levi 
              </h1>
              <p className="mt-2 text-sm text-white/45">
                Acompanhe o desempenho financeiro da sua empresa.
              </p>
            </div>

            <button className="primary-btn" onClick={() => setModalOpen(true)}>
              <Plus className="h-4 w-4" />
              Novo lançamento
            </button>
          </div>

          <div className="mt-6">
            <SummaryCards totals={totals} />
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,0.85fr)]">
            <MainChart transactions={transactions} />

            <div className="grid gap-6">
              <section className="glass-card rounded-[28px] p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white/45">Conta principal</p>
                    <h2 className="mt-1 text-lg font-semibold">Meu perfil</h2>
                  </div>
                  <button
                    onClick={() => setProfileOpen(true)}
                    className="text-sm text-blue-300 hover:text-blue-200"
                  >
                    Ver perfil
                  </button>
                </div>

                <div className="flex items-center gap-4">
                  <img
                    src="https://i.pravatar.cc/100?img=12"
                    alt="Foto de Estevão Oliveira"
                    className="profile-avatar-image"
                  />
                  <div>
                    <h3 className="font-semibold">Levi Limma</h3>
                    <p className="text-sm text-white/45">Administrador</p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="soft-card">
                    <p className="text-xs text-white/45">Empresa</p>
                    <p className="mt-1 text-sm font-medium">Finance Pro</p>
                  </div>
                  <div className="soft-card">
                    <p className="text-xs text-white/45">Plano</p>
                    <p className="mt-1 text-sm font-medium">Profissional</p>
                  </div>
                </div>
              </section>

              <section className="glass-card rounded-[28px] p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white/45">Resumo</p>
                    <h2 className="mt-1 text-lg font-semibold">
                      Distribuição financeira
                    </h2>
                  </div>
                  <TrendingUp className="h-5 w-5 text-blue-300" />
                </div>

                <div className="mx-auto grid h-36 w-36 place-items-center rounded-full bg-[conic-gradient(#4f8cff_0deg_120deg,#22c55e_120deg_230deg,#7c3aed_230deg_300deg,#18233f_300deg_360deg)]">
                  <div className="grid h-24 w-24 place-items-center rounded-full bg-[#0b1020] text-center">
                    <span className="text-xs text-white/45">Saldo</span>
                    <strong className="text-lg">
                      {formatCurrency(totals.balance)}
                    </strong>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  <Legend color="bg-blue-400" label="Vendas" value={formatCurrency(totals.sales)} />
                  <Legend color="bg-emerald-400" label="Lucro" value={formatCurrency(totals.profit)} />
                  <Legend color="bg-violet-400" label="Gastos" value={formatCurrency(totals.expenses)} />
                </div>
              </section>
            </div>
          </div>

          <section className="glass-card mt-6 rounded-[28px] p-5">
            <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-white/45">Atividade recente</p>
                <h2 className="mt-1 text-xl font-semibold">
                  Últimos lançamentos
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative">
                  <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                  <select
                    value={period}
                    onChange={(event) => setPeriod(event.target.value)}
                    className="select-field pl-9"
                  >
                    <option>1 mês</option>
                    <option>3 meses</option>
                    <option>6 meses</option>
                    <option>1 ano</option>
                  </select>
                </div>

                <button
                  className="secondary-btn"
                  onClick={() => setNotice(`Filtro aplicado: ${period}.`)}
                >
                  Filtrar
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {transactions.map((transaction) => (
                <div key={transaction.id} className="transaction-row">
                  <div
                    className={[
                      "transaction-icon",
                      transaction.type === "Entrada"
                        ? "bg-emerald-400/10 text-emerald-300"
                        : "bg-rose-400/10 text-rose-300",
                    ].join(" ")}
                  >
                    {transaction.type === "Entrada" ? (
                      <ArrowDownRight className="h-5 w-5" />
                    ) : (
                      <ArrowUpRight className="h-5 w-5" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-medium">
                      {transaction.name}
                    </h3>
                    <p className="text-xs text-white/40">
                      {transaction.category} · {transaction.date}
                    </p>
                  </div>

                  <span
                    className={[
                      "text-sm font-semibold",
                      transaction.type === "Entrada"
                        ? "text-emerald-300"
                        : "text-rose-300",
                    ].join(" ")}
                  >
                    {transaction.type === "Entrada" ? "+" : "-"}
                    {formatCurrency(transaction.value)}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </section>

        {notice && (
          <div className="fixed bottom-5 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-2 rounded-2xl border border-blue-300/20 bg-[#10182b] px-4 py-3 text-sm text-white shadow-2xl">
            <Check className="h-4 w-4 text-emerald-300" />
            {notice}
          </div>
        )}

        {modalOpen && (
          <div className="fixed inset-0 z-[60] grid place-items-center bg-black/70 p-4 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-[28px] border border-white/10 bg-[#0d1425] p-6 shadow-2xl">
              <div className="mb-6 flex items-start justify-between">
                <div>
                  <p className="text-sm text-white/45">Finance Pro</p>
                  <h2 className="mt-1 text-2xl font-semibold">
                    Novo lançamento
                  </h2>
                </div>

                <button
                  className="icon-btn"
                  onClick={() => setModalOpen(false)}
                  aria-label="Fechar formulário"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <label className="form-label">
                  Descrição
                  <input
                    className="form-input"
                    placeholder="Ex.: Venda de produto"
                    value={form.name}
                    onChange={(event) =>
                      setForm({ ...form, name: event.target.value })
                    }
                  />
                </label>

                <label className="form-label">
                  Categoria
                  <select
                    className="form-input"
                    value={form.category}
                    onChange={(event) =>
                      setForm({ ...form, category: event.target.value })
                    }
                  >
                    <option>Vendas</option>
                    <option>Operacional</option>
                    <option>Contas</option>
                    <option>Marketing</option>
                    <option>Impostos</option>
                  </select>
                </label>

                <label className="form-label">
                  Valor
                  <div className="relative">
                    <DollarSign className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
                    <input
                      className="form-input pl-9"
                      placeholder="0,00"
                      inputMode="decimal"
                      value={form.value}
                      onChange={(event) =>
                        setForm({ ...form, value: event.target.value })
                      }
                    />
                  </div>
                </label>

                <label className="form-label">
                  Tipo
                  <select
                    className="form-input"
                    value={form.type}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        type: event.target.value as TransactionType,
                      })
                    }
                  >
                    <option>Entrada</option>
                    <option>Saída</option>
                  </select>
                </label>

                <button type="submit" className="primary-btn w-full">
                  <Plus className="h-4 w-4" />
                  Adicionar lançamento
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

function Legend({
  color,
  label,
  value,
}: {
  color: string;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between text-sm">
      <div className="flex items-center gap-2">
        <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
        <span className="text-white/60">{label}</span>
      </div>
      <strong>{value}</strong>
    </div>
  );
}