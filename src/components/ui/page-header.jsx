const ELEVATION_HEADER =
  "0px 0px 0px 0px rgba(51,51,51,0.04), 0px 1px 3px 0px rgba(51,51,51,0.16)";

export function PageHeader({ children, className = "" }) {
  return (
    <div
      className={`border-b border-border-base bg-white ${className}`}
      style={{ boxShadow: ELEVATION_HEADER }}
    >
      <div className="pl-[56px] pt-[32px]">{children}</div>
    </div>
  );
}

export function PageHeaderTitle({ icon, title, meta, actions }) {
  return (
    <div className="flex items-start">
      {icon && (
        <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center">
          {icon}
        </div>
      )}

      <div className="ml-[16px] flex flex-1 flex-col">
        <h1 className="text-[32px] font-medium leading-[40px] text-black">
          {title}
        </h1>
        {meta && (
          <div className="mt-[4px] flex items-center text-sm leading-[21px] text-font-subdued">
            {meta}
          </div>
        )}
      </div>

      {actions && <div className="flex items-start pr-[56px]">{actions}</div>}
    </div>
  );
}

export function PageHeaderMeta({ items }) {
  return items.map((item, i) => (
    <span key={i} className="flex items-center">
      {i > 0 && <span className="mx-[8px] h-[18px] w-px bg-border-base" />}
      <span className="flex gap-[4px]">
        <span className="font-medium">{item.label}:</span>
        <span>{item.value}</span>
      </span>
    </span>
  ));
}

export function PageHeaderTabs({ tabs, activeTab, onTabChange }) {
  return (
    <div className="mt-[18px] flex h-[45px] items-end">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={`flex h-full items-center justify-center px-6 text-sm font-medium leading-[21px] ${
            tab === activeTab
              ? "border-b-2 border-brand-purple-light text-brand-purple"
              : "text-font-subdued hover:text-font-default"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
