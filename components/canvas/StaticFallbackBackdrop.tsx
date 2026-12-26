export function StaticFallbackBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none bg-black"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 30%, rgba(61, 245, 197, 0.1), transparent 55%)",
        }}
      />
    </div>
  );
}
