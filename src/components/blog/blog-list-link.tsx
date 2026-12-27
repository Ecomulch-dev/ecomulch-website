"use client";

import { useRouter } from "next/navigation";

/** Where the visitor was on the blog listing when they opened an article. */
const KEY = "ecomulch:blog-list";
/** Set when they ask to go back, so the listing knows to restore the spot. */
const RESTORE = "ecomulch:blog-restore";

export function rememberList() {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ search: window.location.search, y: window.scrollY }));
  } catch {
    /* private browsing: the link simply opens the top of the blog */
  }
}

/** The scroll position to return to, once. */
export function takeRestorePoint(): number | null {
  try {
    const y = sessionStorage.getItem(RESTORE);
    sessionStorage.removeItem(RESTORE);
    return y === null ? null : Number(y);
  } catch {
    return null;
  }
}

/** Link back to the listing, keeping the chosen category and place on the page. */
export function BlogListLink({ className, children }: { className?: string; children: React.ReactNode }) {
  const router = useRouter();
  return (
    <a
      href="/blog"
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        let saved: { search: string; y: number } | null = null;
        try {
          saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
          if (saved) sessionStorage.setItem(RESTORE, String(saved.y));
        } catch {
          /* fall through to the plain listing */
        }
        e.preventDefault();
        router.push(`/blog${saved?.search ?? ""}`, { scroll: !saved });
      }}
    >
      {children}
    </a>
  );
}
