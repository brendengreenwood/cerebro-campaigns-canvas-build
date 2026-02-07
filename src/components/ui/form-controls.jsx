import { useState, useRef, useEffect } from "react";
import { ChevronDown, X, DollarSign, Calendar } from "lucide-react";

export function InputLabel({ children, disabled = false }) {
  return (
    <label
      className={`text-xs font-medium leading-[18px] ${disabled ? "text-font-placeholder" : "text-font-default"}`}
    >
      {children}
    </label>
  );
}

export function InputInfo({ children }) {
  return (
    <p className="text-xs leading-[18px] text-font-subdued">{children}</p>
  );
}

export function InputText({
  label,
  value,
  onChange,
  disabled = false,
  clearable = false,
  className = "",
}) {
  return (
    <div className={`flex flex-col gap-[4px] ${className}`}>
      {label && <InputLabel disabled={disabled}>{label}</InputLabel>}
      <div
        className={`flex h-[32px] items-center gap-[5px] rounded-lg border p-3 ${
          disabled
            ? "border-transparent bg-bg-contrast"
            : "border-border-input bg-white"
        }`}
      >
        <input
          type="text"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          disabled={disabled}
          className="flex-1 bg-transparent text-sm leading-[21px] text-font-default outline-none placeholder:text-font-placeholder disabled:text-font-placeholder"
        />
        {clearable && value && !disabled && (
          <button
            onClick={() => onChange?.("")}
            className="shrink-0"
          >
            <X className="h-4 w-4 text-font-subdued" />
          </button>
        )}
      </div>
    </div>
  );
}

export function InputCurrency({
  label,
  value,
  onChange,
  disabled = false,
  clearable = false,
  className = "",
}) {
  return (
    <div className={`flex flex-col gap-[4px] ${className}`}>
      {label && <InputLabel disabled={disabled}>{label}</InputLabel>}
      <div
        className={`flex h-[32px] items-center gap-[4px] rounded-lg border px-2 py-3 ${
          disabled
            ? "border-transparent bg-bg-contrast"
            : "border-border-input bg-white"
        }`}
      >
        <DollarSign className="h-5 w-5 shrink-0 text-font-default" />
        <div className="h-[32px] w-px shrink-0 bg-border-input" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          disabled={disabled}
          className="flex-1 bg-transparent text-sm leading-[21px] text-font-default outline-none placeholder:text-font-placeholder disabled:text-font-placeholder"
        />
        {clearable && value && !disabled && (
          <button
            onClick={() => onChange?.("")}
            className="shrink-0"
          >
            <X className="h-4 w-4 text-font-subdued" />
          </button>
        )}
      </div>
    </div>
  );
}

export function InputDate({
  label,
  value,
  onChange,
  disabled = false,
  className = "",
}) {
  return (
    <div className={`flex flex-col gap-[4px] ${className}`}>
      {label && <InputLabel disabled={disabled}>{label}</InputLabel>}
      <div
        className={`flex h-[32px] items-center gap-[5px] rounded-lg border p-3 ${
          disabled
            ? "border-transparent bg-bg-contrast"
            : "border-border-input bg-white"
        }`}
      >
        <input
          type="text"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          disabled={disabled}
          className="flex-1 bg-transparent text-sm leading-[21px] text-font-default outline-none placeholder:text-font-placeholder"
        />
        <Calendar className="h-4 w-4 shrink-0 text-font-subdued" />
      </div>
    </div>
  );
}

const OPTION_HEIGHT = 32;
const VISIBLE_OPTIONS = 5;
const MENU_MAX_HEIGHT = OPTION_HEIGHT * VISIBLE_OPTIONS;

export function InputSelect({
  label,
  value,
  options = [],
  onChange,
  disabled = false,
  hint,
  className = "",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && menuRef.current) {
      setTimeout(() => {
        menuRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 210);
    }
  }, [isOpen]);

  const displayValue = options.length > 0
    ? (typeof options[0] === "string"
        ? value
        : options.find((o) => o.value === value)?.label || value)
    : value;

  function handleSelect(optValue) {
    onChange?.(optValue);
    setIsOpen(false);
  }

  return (
    <div ref={containerRef} className={`flex flex-col gap-[4px] ${className}`}>
      {label && <InputLabel disabled={disabled}>{label}</InputLabel>}
      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setIsOpen((prev) => !prev)}
        className={`flex h-[32px] items-center justify-between rounded-lg border px-3 ${
          disabled
            ? "border-transparent bg-bg-contrast"
            : isOpen
              ? "border-brand-purple bg-white"
              : "border-border-input bg-white"
        }`}
      >
        <span
          className={`truncate text-xs font-medium leading-[18px] ${
            disabled ? "text-font-placeholder" : "text-font-default"
          }`}
        >
          {displayValue}
        </span>
        <ChevronDown
          className={`ml-2 h-4 w-4 shrink-0 transition-transform ${
            isOpen ? "rotate-180" : ""
          } ${disabled ? "text-font-placeholder" : "text-font-subdued"}`}
        />
      </button>
      <div
        ref={menuRef}
        className="overflow-hidden transition-all duration-200 ease-in-out"
        style={{
          maxHeight: isOpen ? `${MENU_MAX_HEIGHT}px` : "0px",
          opacity: isOpen ? 1 : 0,
        }}
      >
        <div
          className="overflow-y-auto rounded-lg border border-border-base bg-white"
          style={{
            maxHeight: `${MENU_MAX_HEIGHT}px`,
            overscrollBehavior: "contain",
            boxShadow:
              "0px 0px 0px 1px rgba(51,51,51,0.04), 0px 4px 8px 0px rgba(0,0,0,0.08)",
          }}
        >
          {options.map((opt) => {
            const optValue = typeof opt === "string" ? opt : opt.value;
            const optLabel = typeof opt === "string" ? opt : opt.label;
            const isSelected = optValue === value;
            return (
              <button
                key={optValue}
                type="button"
                onClick={() => handleSelect(optValue)}
                className={`flex w-full items-center px-3 text-left text-xs font-medium leading-[18px] ${
                  isSelected
                    ? "bg-brand-purple/5 text-brand-purple"
                    : "text-font-default hover:bg-bg-contrast"
                }`}
                style={{ height: `${OPTION_HEIGHT}px` }}
              >
                {optLabel}
              </button>
            );
          })}
        </div>
      </div>
      {hint && <InputInfo>{hint}</InputInfo>}
    </div>
  );
}

export function InputToggle({ label, checked, onChange, className = "" }) {
  return (
    <div className={`flex items-center gap-[8px] ${className}`}>
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange?.(!checked)}
        className={`relative h-[16px] w-[28px] shrink-0 rounded-full transition-colors ${
          checked ? "bg-brand-purple" : "bg-bg-contrast"
        }`}
      >
        <div
          className={`absolute top-0 h-[16px] w-[16px] rounded-full border bg-white transition-transform ${
            checked
              ? "translate-x-[12px] border-brand-purple-light"
              : "translate-x-0 border-border-base"
          }`}
          style={{
            boxShadow: "0px 1px 3px 0px rgba(0,0,0,0.16)",
          }}
        />
      </button>
      {label && (
        <span className="text-xs font-medium leading-[18px] text-font-default">
          {label}
        </span>
      )}
    </div>
  );
}

export function FormSection({ title, children, className = "" }) {
  return (
    <fieldset
      className={`relative rounded-lg border border-[#B3B6BC] px-[32px] py-[32px] ${className}`}
    >
      {title && (
        <legend className="px-[8px] text-sm font-bold leading-[21px] text-font-default">
          {title}
        </legend>
      )}
      {children}
    </fieldset>
  );
}
