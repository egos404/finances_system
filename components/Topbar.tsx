"use client";

import { Bell, Moon, Search, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type TopbarProps = {
  profileOpen: boolean;
  onProfileClick: () => void;
  onThemeMessage: (message: string) => void;
};

export default function Topbar({
  profileOpen,
  onProfileClick,
  onThemeMessage,
}: TopbarProps) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("finance-theme") as
      | "dark"
      | "light"
      | null;

    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.dataset.theme = savedTheme;
    }
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";

    setTheme(nextTheme);
    localStorage.setItem("finance-theme", nextTheme);
    document.documentElement.dataset.theme = nextTheme;

    onThemeMessage(
      nextTheme === "dark"
        ? "Tema escuro ativado."
        : "Tema claro ativado.",
    );
  }

  return (
    <header className="glass-card flex items-center justify-between gap-3 rounded-[28px] p-3 sm:p-4">
      <div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl bg-black/20 px-3 py-3 sm:px-4">
        <Search className="h-4 w-4 shrink-0 text-white/40" />
        <input
          className="min-w-0 w-full bg-transparent text-sm outline-none placeholder:text-white/35"
          placeholder="Pesquisar lançamentos..."
        />
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <button
          className="icon-btn"
          onClick={toggleTheme}
          aria-label="Alterar tema"
          title="Alterar tema"
        >
          {theme === "dark" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </button>

        <button
          className="icon-btn relative"
          onClick={() => onThemeMessage("Você não possui novas notificações.")}
          aria-label="Notificações"
        >
          <Bell className="h-4 w-4" />
          <span className="notification-dot" />
        </button>

        <button
          onClick={onProfileClick}
          className={[
            "hidden items-center gap-3 rounded-2xl px-3 py-2 transition md:flex",
            profileOpen ? "bg-white/10" : "bg-white/5 hover:bg-white/10",
          ].join(" ")}
        >
          <img
            src="https://i.pravatar.cc/100?img=12"
            alt="Foto de perfil"
            className="profile-avatar-small object-cover"
          />
          <div className="text-left">
            <p className="text-sm font-medium">Levi Limma</p>
            <p className="text-xs text-white/45">Administrador</p>
          </div>
        </button>
      </div>
    </header>
  );
}