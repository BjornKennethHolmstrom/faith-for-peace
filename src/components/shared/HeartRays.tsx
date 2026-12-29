// The heart from the site's symbol, with its rays as paths in different colors.
// Each ray: middle angle, half width (degrees), color.
const rays: [number, number, string][] = [
  [4, 5, 'fill-marigold'],
  [27, 8, 'fill-rose'],
  [52, 4, 'fill-lapis'],
  [75, 7, 'fill-marigold'],
  [101, 5, 'fill-leaf'],
  [128, 9, 'fill-lapis'],
  [153, 4, 'fill-rose'],
  [178, 7, 'fill-marigold'],
  [204, 5, 'fill-leaf'],
  [229, 8, 'fill-rose'],
  [255, 4, 'fill-marigold'],
  [280, 7, 'fill-lapis'],
  [308, 9, 'fill-leaf'],
  [335, 5, 'fill-rose'],
];

const point = (degrees: number) => {
  const angle = (degrees * Math.PI) / 180;
  return `${(50 + 300 * Math.cos(angle)).toFixed(1)},${(50 + 300 * Math.sin(angle)).toFixed(1)}`;
};

export default function HeartRays({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
      {rays.map(([middle, half, color]) => (
        <polygon key={middle} points={`50,50 ${point(middle - half)} ${point(middle + half)}`} className={color} />
      ))}
      <circle cx="50" cy="50" r="23" className="fill-plum" />
      <path
        transform="translate(20 20) scale(0.6)"
        d="M50 75C50 75 25 55 25 40C25 32 31 25 40 25C45 25 48 28 50 32C52 28 55 25 60 25C69 25 75 32 75 40C75 55 50 75 50 75Z"
        className="fill-white"
      />
    </svg>
  );
}
