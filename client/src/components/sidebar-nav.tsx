import { Link, useLocation } from "wouter";
import { LayoutDashboard, Users, Settings as SettingsIcon, Plus, Menu, X, Moon, Sun } from "lucide-react";
import { Logo } from "./logo";
import { useState } from "react";
import { useTheme } from "./theme-provider";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/clients", label: "Clients", icon: Users },
  { href: "/settings", label: "Settings", icon: SettingsIcon },
];

export function SidebarNav() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggle } = useTheme();

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location === href || location.startsWith(href + "/");
  };

  const navContent = (
    <>
      <div className="px-5 py-5 flex items-center gap-2.5 border-b border-sidebar-border">
        <Logo className="h-7 w-7 text-sidebar-foreground" />
        <div>
          <div className="text-sidebar-foreground font-semibold text-base tracking-tight">
            Receptionist<span className="text-primary">AI</span>
          </div>
          <div className="text-[10px] uppercase tracking-wider text-sidebar-foreground/50">
            Admin Console
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {nav.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link key={item.href} href={item.href}>
              <a
                data-testid={`link-nav-${item.label.toLowerCase()}`}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </a>
            </Link>
          );
        })}
      </nav>

      <div className="px-3 pb-4 pt-2 border-t border-sidebar-border space-y-2">
        <Link href="/clients/new">
          <a
            data-testid="button-sidebar-add-client"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-2 w-full px-3 py-2.5 rounded-md bg-primary text-primary-foreground font-medium text-sm hover:brightness-110 transition"
          >
            <Plus className="h-4 w-4" /> Add Client
          </a>
        </Link>
        <button
          data-testid="button-theme-toggle"
          onClick={toggle}
          className="flex items-center gap-2 w-full px-3 py-2 rounded-md text-xs text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground transition"
        >
          {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          {theme === "dark" ? "Light mode" : "Dark mode"}
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* mobile header */}
      <div className="md:hidden sticky top-0 z-40 flex items-center justify-between h-14 px-4 bg-sidebar text-sidebar-foreground border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <Logo className="h-5 w-5" />
          <span className="font-semibold text-sm">
            Receptionist<span className="text-primary">AI</span>
          </span>
        </div>
        <button
          data-testid="button-mobile-menu"
          onClick={() => setMobileOpen((v) => !v)}
          className="p-2 hover:bg-sidebar-accent rounded-md"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* mobile drawer */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 bg-black/50"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="absolute left-0 top-0 bottom-0 w-64 bg-sidebar text-sidebar-foreground flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {navContent}
          </aside>
        </div>
      )}

      {/* desktop sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 bottom-0 w-60 bg-sidebar text-sidebar-foreground flex-col border-r border-sidebar-border z-30">
        {navContent}
      </aside>
    </>
  );
}
