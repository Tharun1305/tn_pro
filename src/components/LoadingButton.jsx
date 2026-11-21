import { memo } from "react";
import { Check, AlertCircle } from "lucide-react";
import Spinner from "./Spinner";

function LoadingButtonComponent({
  children,
  isLoading = false,
  isSuccess = false,
  isError = false,
  loadingText = "Processing...",
  successText = "Completed!",
  errorText = "Failed",
  variant = "primary",
  className = "",
  disabled = false,
  onClick,
  type = "button",
  ...props
}) {
  const variantStyles = {
    primary: "glass-btn-primary text-ink font-semibold",
    secondary: "glass-btn-secondary text-bone font-semibold",
    ghost: "border border-white/10 bg-white/5 text-bone hover:bg-white/10",
  };

  const currentVariant = variantStyles[variant] || variantStyles.primary;
  const isDisabled = disabled || isLoading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      aria-busy={isLoading}
      aria-disabled={isDisabled}
      className={`relative inline-grid place-items-center rounded-full transition-all duration-200 active:scale-95 disabled:pointer-events-none disabled:opacity-85 ${currentVariant} ${className}`}
      {...props}
    >
      {/* Ghost Content: Holds exact intrinsic width and height so button dimensions never shift */}
      <span
        className={`col-start-1 row-start-1 inline-flex items-center justify-center gap-2 transition-opacity duration-150 ${
          isLoading || isSuccess || isError ? "opacity-0 invisible" : "opacity-100 visible"
        }`}
      >
        {children}
      </span>

      {/* Loading Overlay */}
      {isLoading && (
        <span className="col-start-1 row-start-1 inline-flex items-center justify-center gap-2 font-medium">
          <Spinner
            size="sm"
            color={variant === "primary" ? "current" : "amber"}
            label={loadingText}
          />
          <span>{loadingText}</span>
        </span>
      )}

      {/* Success Overlay */}
      {isSuccess && (
        <span className="col-start-1 row-start-1 inline-flex items-center justify-center gap-1.5 font-medium text-emerald-400">
          <Check size={16} strokeWidth={2.5} className="animate-scale-in" />
          <span>{successText}</span>
        </span>
      )}

      {/* Error Overlay */}
      {isError && (
        <span className="col-start-1 row-start-1 inline-flex items-center justify-center gap-1.5 font-medium text-rose-400">
          <AlertCircle size={16} strokeWidth={2.5} className="animate-scale-in" />
          <span>{errorText}</span>
        </span>
      )}
    </button>
  );
}

export default memo(LoadingButtonComponent);
