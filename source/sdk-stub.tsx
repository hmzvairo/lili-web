// Stand-ins for the two Space-SDK helpers the UI imports, so the
// static GitHub Pages copy needs no Space runtime.
export function SafeAreaTopScrim({
  backgroundColor,
}: {
  backgroundColor?: string;
}) {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[90]"
      style={{
        height: "env(safe-area-inset-top, 0px)",
        backgroundColor: backgroundColor ?? "transparent",
      }}
    />
  );
}

export function setFailureNoticeText(
  _fn: (error: unknown, message: string) => string,
) {
  // Mutations surface their own Arabic error text in the UI already.
}
