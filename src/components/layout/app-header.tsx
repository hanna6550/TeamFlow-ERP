
"use client";

import { usePathname } from "next/navigation";
import { Bell, Search, Menu } from "lucide-react";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/hr": "Human Resources",
  "/inventory": "Inventory",
  "/sales": "Sales & CRM",
  "/procurement": "Procurement",
  "/finance": "Finance",
  "/projects": "Project Management",
  "/settings": "Settings",
};

interface AppHeaderProps {
  onMenuClick: () => void;
}

export function AppHeader({ onMenuClick }: AppHeaderProps) {
  const pathname = usePathname();
  const title = pageTitles[pathname] ?? "TeamFlow";

  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-4 md:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          aria-label="Open navigation menu"
        >
          <Menu size={21} />
        </button>

        <div>
          <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
          <p className="hidden text-xs text-slate-500 sm:block">
            Welcome to your workspace
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-lg border bg-slate-50 px-3 py-2 sm:flex">
          <Search size={17} className="text-slate-400" />
          <input
            type="search"
            placeholder="Search..."
            className="w-36 bg-transparent text-sm outline-none placeholder:text-slate-400 md:w-52"
          />
          <kbd className="hidden rounded border bg-white px-1.5 py-0.5 text-xs text-slate-400 md:block">
            /
          </kbd>
        </div>

        <button
          aria-label="Notifications"
          className="relative rounded-lg p-2 text-slate-600 hover:bg-slate-100"
        >
          <Bell size={20} />
          <span className="absolute right-2 top-2 size-2 rounded-full bg-red-500" />
        </button>

        <div className="flex items-center gap-2 border-l pl-3">
          <div className="flex size-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
            A
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-slate-800">Admin User</p>
            <p className="text-xs text-slate-500">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}
