const ELEVATION_1 =
  "0px 0px 0px 1px rgba(51,51,51,0.04), 0px 1px 3px 0px rgba(51,51,51,0.16)";

export function SettingsPanel({ title, actions, children, className = "" }) {
  return (
    <div
      className={`w-[427px] rounded-lg border border-border-base bg-white ${className}`}
      style={{ boxShadow: ELEVATION_1 }}
    >
      {title && (
        <div className="flex h-[73px] items-center justify-between border-b border-border-base px-[24px]">
          <h2 className="text-xl font-medium leading-[25px] text-font-default">
            {title}
          </h2>
          {actions}
        </div>
      )}
      {children}
    </div>
  );
}

export function SettingsSection({ label, children, bordered = false }) {
  return (
    <div
      className={`flex flex-col gap-[16px] bg-white p-[24px] ${bordered ? "border-b border-border-base" : ""}`}
    >
      <p className="text-xs font-medium leading-[18px] text-font-subdued">
        {label}
      </p>
      {children}
    </div>
  );
}

export function SettingsRow({ label, value, isLink = false }) {
  return (
    <div className="flex gap-[24px] text-sm leading-[21px]">
      <span className="w-[178px] shrink-0 font-medium text-font-default">
        {label}
      </span>
      <span
        className={`w-[177px] shrink-0 break-all ${isLink ? "text-font-interactive" : "text-font-default"}`}
      >
        {value}
      </span>
    </div>
  );
}

export function SettingsRows({ rows }) {
  return (
    <div className="flex flex-col gap-[4px]">
      {rows.map((row, i) => (
        <SettingsRow
          key={`${row.label}-${i}`}
          label={row.label}
          value={row.value}
          isLink={row.isLink}
        />
      ))}
    </div>
  );
}
