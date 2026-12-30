import { LuCircleAlert, LuRefreshCw } from "react-icons/lu";

export default function NodeErrorState({
  message = "Unable to load conversation nodes.",
  onRetry,
  isRetrying = false,
}) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-red-200 bg-red-50 p-5">
      <div className="flex items-start gap-3">
        <div className="shrink-0 rounded-xl bg-red-100 p-2 text-red-600">
          <LuCircleAlert size={20} />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-red-800">
            Something went wrong
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-red-700">{message}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onRetry}
        disabled={isRetrying}
        className="inline-flex w-fit items-center justify-center gap-2 rounded-xl bg-red-100 px-4 py-2.5 text-sm font-medium text-red-700 transition hover:bg-red-200 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <LuRefreshCw size={15} className={isRetrying ? "animate-spin" : ""} />

        {isRetrying ? "Retrying..." : "Try Again"}
      </button>
    </div>
  );
}
