import { memo } from "react";
import { AlertTriangle, RefreshCw, FolderOpen, WifiOff } from "lucide-react";
import Spinner from "./Spinner";

function ApiStateContainerComponent({
  state = "idle", // "idle" | "loading" | "empty" | "error" | "success"
  loadingComponent = null,
  emptyTitle = "No data available",
  emptyMessage = "There are currently no items to display.",
  errorTitle = "Failed to load content",
  errorMessage = "A network error occurred while retrieving data.",
  isSlowConnection = false,
  onRetry = null,
  retryText = "Retry Request",
  children,
  className = "",
}) {
  if (state === "loading") {
    if (loadingComponent) {
      return (
        <div className={`space-y-4 ${className}`}>
          {isSlowConnection && (
            <div className="flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs text-amber-300 backdrop-blur-md animate-fade">
              <Spinner size="xs" color="amber" />
              <span>Slow network connection detected. Calibrating high-fidelity telemetry...</span>
            </div>
          )}
          {loadingComponent}
        </div>
      );
    }

    return (
      <div className={`glass-panel flex min-h-[220px] flex-col items-center justify-center rounded-3xl p-8 text-center ${className}`}>
        <Spinner size="lg" color="amber" label="Loading telemetry..." />
        <p className="mt-4 font-display text-sm font-semibold text-bone">
          Retrieving live telemetry...
        </p>
        {isSlowConnection && (
          <p className="mt-2 text-xs text-amber-400/80">
            Slow network connection detected. Standby...
          </p>
        )}
      </div>
    );
  }

  if (state === "empty") {
    return (
      <div className={`glass-panel flex min-h-[220px] flex-col items-center justify-center rounded-3xl p-8 text-center ${className}`}>
        <div className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-bone/50">
          <FolderOpen size={22} />
        </div>
        <h4 className="mt-3 font-display text-base font-bold text-bone">{emptyTitle}</h4>
        <p className="mt-1 max-w-sm text-xs text-bone/60">{emptyMessage}</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="glass-btn-secondary mt-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold"
          >
            <RefreshCw size={12} />
            <span>Refresh</span>
          </button>
        )}
      </div>
    );
  }

  if (state === "error") {
    return (
      <div className={`glass-panel flex min-h-[220px] flex-col items-center justify-center rounded-3xl border-rose-500/30 bg-rose-950/20 p-8 text-center ${className}`}>
        <div className="grid size-12 place-items-center rounded-2xl border border-rose-500/30 bg-rose-500/10 text-rose-400">
          <WifiOff size={22} />
        </div>
        <h4 className="mt-3 font-display text-base font-bold text-rose-300">{errorTitle}</h4>
        <p className="mt-1 max-w-sm text-xs text-bone/70">{errorMessage}</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="glass-btn-primary mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold"
          >
            <RefreshCw size={13} className="animate-spin [animation-duration:4s]" />
            <span>{retryText}</span>
          </button>
        )}
      </div>
    );
  }

  return <>{children}</>;
}

export default memo(ApiStateContainerComponent);
