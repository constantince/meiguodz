"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      <h2 className="text-lg font-semibold text-foreground mb-2">出错了</h2>
      <p className="text-sm text-muted-foreground mb-4 text-center max-w-md">
        {error.message}
      </p>
      <button
        type="button"
        onClick={reset}
        className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
      >
        重试
      </button>
    </div>
  );
}
