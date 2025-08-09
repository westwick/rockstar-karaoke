export default function CTAButton({ label = "Book Now", onClick }) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 rounded-2xl text-sm font-semibold border transition active:scale-[.98]"
      style={{ color: "var(--accent)", borderColor: "var(--accent)" }}
    >
      {label}
    </button>
  );
}
