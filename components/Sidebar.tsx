import {
  BarChart3,
  FileText,
  LayoutDashboard,
  LogOut,
  Receipt,
  Settings,
  Wallet,
} from "lucide-react";

const items = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Wallet, label: "Vendas" },
  { icon: Receipt, label: "Gastos" },
  { icon: BarChart3, label: "Relatórios" },
  { icon: FileText, label: "Categorias" },
  { icon: Settings, label: "Configurações" },
];

type SidebarProps = {
  activeSection: string;
  onSectionChange: (section: string) => void;
};

export default function Sidebar({
  activeSection,
  onSectionChange,
}: SidebarProps) {
  return (
    <div className="flex min-h-full flex-col">
      <div className="glass-card rounded-[28px] p-4">
        <div className="flex items-center gap-3">
          <div className="logo-mark">
            <Wallet className="h-5 w-5" />
          </div>

          <div>
            <h1 className="text-lg font-semibold">Finance Pro</h1>
            <p className="text-xs text-white/45">Controle financeiro</p>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
          Menu principal
        </p>

        <nav className="space-y-2">
          {items.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.label;

            return (
              <button
                key={item.label}
                onClick={() => onSectionChange(item.label)}
                className={[
                  "sidebar-link w-full text-left",
                  active ? "sidebar-link-active" : "",
                ].join(" ")}
              >
                <Icon className="h-[18px] w-[18px]" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto pt-8">
        <div className="rounded-[24px] border border-blue-400/15 bg-blue-400/10 p-4">
          <p className="text-sm font-medium">Organize suas finanças</p>
          <p className="mt-2 text-xs leading-5 text-white/50">
            Adicione lançamentos e acompanhe seus resultados.
          </p>
          <button
            onClick={() => onSectionChange("Novo lançamento")}
            className="mt-4 w-full rounded-xl bg-blue-500 px-3 py-2 text-xs font-semibold transition hover:bg-blue-400"
          >
            Começar agora
          </button>
        </div>

        <button
          onClick={() => onSectionChange("Sair")}
          className="sidebar-link mt-4 w-full text-white/45"
        >
          <LogOut className="h-[18px] w-[18px]" />
          Sair
        </button>
      </div>
    </div>
  );
}