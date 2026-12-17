/**
 * Re-mounts on every admin navigation, so each screen sharpens and rises in
 * (the same soft blur-in as the public site; off for reduced motion).
 */
export default function AdminTemplate({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
