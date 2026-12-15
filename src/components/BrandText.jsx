// Renders the ClothKn brand name with its two colours everywhere:
// "Cloth" in the old Style colour (white on this dark theme), "Kn" in the old Nest gold.
export default function BrandText({ text }) {
  const value = String(text ?? "");
  const parts = value.split(/(ClothKn|StyleNest)/g);
  if (parts.length === 1) return value;
  return parts.map((part, i) =>
    part === "ClothKn" || part === "StyleNest" ? (
      <span key={i}>
        <span className="text-white">Cloth</span>
        <span className="text-[#C9A36A]">Kn</span>
      </span>
    ) : (
      part
    ),
  );
}
