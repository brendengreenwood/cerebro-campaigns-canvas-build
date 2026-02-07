const ELEVATION_1 =
  "0px 0px 0px 1px rgba(51,51,51,0.04), 0px 1px 3px 0px rgba(51,51,51,0.16)";

export default function MetricCard({ label, value, subtext, className = "" }) {
  return (
    <div
      className={`h-[106px] flex-1 rounded-lg bg-white p-4 ${className}`}
      style={{ boxShadow: ELEVATION_1 }}
    >
      <p className="text-xs font-medium leading-[18px] text-black">{label}</p>
      <p className="mt-[4px] text-2xl font-medium leading-[30px] text-black">
        {value}
      </p>
      {subtext && (
        <p className="mt-[4px] text-xs leading-[18px] text-font-subdued">
          {subtext}
        </p>
      )}
    </div>
  );
}
