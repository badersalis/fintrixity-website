export function Sparkline({ data, color }: { data: number[]; color: string }) {
  const W = 88, H = 32;
  const mn = Math.min(...data), mx = Math.max(...data);
  const points = data
    .map((v, i) => `${((i / (data.length - 1)) * W).toFixed(1)},${(H - 3 - ((v - mn) / (mx - mn || 1)) * (H - 6)).toFixed(1)}`)
    .join(" ");
  return (
    <svg className="spark" viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false">
      <polyline className="draw" pathLength={1} points={points} fill="none" stroke={color} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
