const ELEVATION_1 =
  "0px 0px 0px 1px rgba(51,51,51,0.04), 0px 1px 3px 0px rgba(51,51,51,0.16)";

export function DataBarGroup({ title, children, className = "" }) {
  return (
    <div
      className={`rounded-lg bg-white ${className}`}
      style={{ boxShadow: ELEVATION_1 }}
    >
      {title && (
        <div className="flex h-[55px] items-center px-6">
          <h2 className="text-xl font-normal leading-[25px] text-font-default">
            {title}
          </h2>
        </div>
      )}
      {children}
    </div>
  );
}

export function DataBarRow({
  label,
  value,
  subtext,
  percentage,
  barFill,
  maxValue,
  color,
  ticks = [],
  formatTick,
}) {
  const barWidth = maxValue > 0 ? (barFill / maxValue) * 100 : 0;

  return (
    <>
      <div className="h-px bg-bg-contrast" />
      <div className="flex h-[122px] gap-[33px] px-[24px] py-[24px]">
        <div className="w-[176px] shrink-0">
          <div className="flex w-[176px] items-center justify-between">
            <span className="text-xs font-medium leading-[18px] text-black">
              {label}
            </span>
            {percentage != null && (
              <span className="inline-flex h-[19px] items-center rounded-lg border border-border-base px-1 text-xs font-medium leading-[12px] text-font-placeholder">
                {percentage}%
              </span>
            )}
          </div>
          <p className="mt-[4px] text-2xl font-medium leading-[30px] text-black">
            {value}
          </p>
          {subtext && (
            <p className="mt-[4px] text-xs leading-[18px] text-font-subdued">
              {subtext}
            </p>
          )}
        </div>

        <div className="flex-1">
          <div className="relative h-[42px]">
            <div className="absolute inset-0 rounded bg-bg-contrast" />
            <div
              className="absolute inset-y-0 left-0 rounded"
              style={{
                width: `${barWidth}%`,
                backgroundColor: color,
              }}
            />
          </div>

          {ticks.length > 0 && (
            <div className="mt-[4px] flex justify-between">
              {ticks.map((tick, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="h-[8px] w-px bg-bg-contrast" />
                  <p className="text-xs leading-[18px] text-font-placeholder">
                    {formatTick ? formatTick(tick) : tick}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
