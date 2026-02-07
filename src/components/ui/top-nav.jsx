import { Bell, HelpCircle, Settings, Search, ChevronDown, User } from "lucide-react";

export function TopNav({ navItems = [], activeItem, accountLabel, userName, onNavClick }) {
  return (
    <header className="flex h-[64px] items-center justify-between bg-black px-4">
      <div className="flex items-center gap-4">
        <span className="text-xl font-bold tracking-tight text-white">
          Roundel<sup className="text-[10px]">&trade;</sup>
        </span>

        {accountLabel && (
          <div className="flex h-16 items-center gap-2 border-l border-r border-font-subdued px-3">
            <span className="text-sm text-white">{accountLabel}</span>
            <ChevronDown className="h-4 w-4 text-white" />
          </div>
        )}

        <nav className="flex items-center">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => onNavClick?.(item)}
              className={`rounded-lg px-4 py-2 text-sm font-medium ${
                item === activeItem
                  ? "bg-bg-base text-font-default"
                  : "text-white hover:text-white/70"
              }`}
            >
              {item}
            </button>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex h-8 w-[333px] items-center gap-2 rounded-lg border border-border-input px-3">
          <Search className="h-4 w-4 text-font-placeholder" />
          <span className="text-sm text-font-placeholder">Search</span>
        </div>

        <div className="flex items-center gap-4">
          <Bell className="h-5 w-5 text-white" />
          <HelpCircle className="h-5 w-5 text-white" />
          <Settings className="h-5 w-5 text-white" />
        </div>

        {userName && (
          <button className="flex items-center gap-2 rounded-md border border-border-input px-2.5 py-2 text-sm text-white hover:bg-white/10">
            <User className="h-5 w-5" />
            {userName}
          </button>
        )}
      </div>
    </header>
  );
}
