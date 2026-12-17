"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ChevronDown,
  ExternalLink,
  LayoutDashboard,
  Leaf,
  LogOut,
  Menu,
  Newspaper,
  Settings,
  X,
} from "lucide-react";
import { GROUPS, type SiteMapEntry } from "@/lib/content/site-map";

const MAIN = [
  { href: "/admin", label: "Dashboard", Icon: LayoutDashboard, match: (p: string) => p === "/admin" },
  { href: "/admin/articles", label: "Blog articles", Icon: Newspaper, match: (p: string) => p.startsWith("/admin/articles") },
  { href: "/admin/settings", label: "Site settings", Icon: Settings, match: (p: string) => p === "/admin/settings" },
];

function Brand() {
  return (
    <Link href="/admin" className="flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white shadow-go">
        <Leaf className="h-5 w-5" strokeWidth={2} />
      </span>
      <span>
        <span className="block font-display text-base font-800 leading-none text-ink">EcoMulch</span>
        <span className="block text-xs text-muted">Content manager</span>
      </span>
    </Link>
  );
}

/**
 * Admin navigation. Laptops: a fixed column on the left. Phones: a slim top
 * bar whose Menu button slides the same column in as a drawer, so the editor
 * always gets the full screen width.
 */
export function AdminSidebar({ pages }: { pages: SiteMapEntry[] }) {
  const pathname = usePathname();
  const router = useRouter();
  const activeGroup = pages.find((p) => pathname === `/admin/pages/${p.slug}`)?.group;
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    activeGroup ? { [activeGroup]: true } : pathname.startsWith("/admin/articles") ? { Blog: true } : {},
  );
  const [drawer, setDrawer] = useState(false);

  // Sliding highlight behind the active main link.
  const navRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<{ top: number; height: number } | null>(null);
  const activeMain = MAIN.findIndex((m) => m.match(pathname));
  useLayoutEffect(() => {
    const el = navRef.current?.querySelector<HTMLElement>(`[data-main="${activeMain}"]`);
    setPill(el ? { top: el.offsetTop, height: el.offsetHeight } : null);
  }, [activeMain]);

  useEffect(() => setDrawer(false), [pathname]);
  useEffect(() => {
    if (!drawer) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawer]);

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  const subCls = (active: boolean) =>
    `flex min-h-10 items-center truncate rounded-lg px-3 text-sm transition-colors ${
      active ? "bg-brand-50 font-700 text-brand-700" : "text-ink-light hover:bg-surface hover:text-ink"
    }`;

  return (
    <>
      {/* Phone top bar */}
      <div className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-line bg-white/90 px-4 backdrop-blur-md lg:hidden">
        <Brand />
        <button
          type="button"
          onClick={() => setDrawer(true)}
          aria-label="Open admin menu"
          aria-expanded={drawer}
          aria-controls="admin-nav"
          className="press -mr-2 grid h-11 w-11 place-items-center rounded-full text-ink hover:bg-surface"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {/* Drawer backdrop (phones) */}
      <div
        onClick={() => setDrawer(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-50 bg-pine-deep/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          drawer ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        id="admin-nav"
        className={`fixed inset-y-0 left-0 z-50 flex w-[min(19rem,86vw)] flex-col gap-5 overflow-y-auto border-r border-line bg-white p-5 shadow-2xl transition-transform duration-500 ease-out-expo lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:w-64 lg:shrink-0 lg:translate-x-0 lg:shadow-none ${
          drawer ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <Brand />
          <button
            type="button"
            onClick={() => setDrawer(false)}
            aria-label="Close admin menu"
            className="press -mr-2 grid h-11 w-11 place-items-center rounded-full text-ink hover:bg-surface lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex flex-col gap-1">
          <div ref={navRef} className="relative flex flex-col gap-1">
            {pill && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 rounded-xl bg-brand-600 shadow-go transition-[transform,height] duration-500 ease-out-expo"
                style={{ transform: `translateY(${pill.top}px)`, height: pill.height, top: 0 }}
              />
            )}
            {MAIN.map(({ href, label, Icon }, i) => {
              const active = i === activeMain;
              return (
                <Link
                  key={href}
                  href={href}
                  data-main={i}
                  className={`relative flex min-h-11 items-center gap-2.5 rounded-xl px-3 text-sm font-700 transition-colors duration-300 ${
                    active ? "text-white" : "text-ink-light hover:bg-brand-50 hover:text-brand-700"
                  }`}
                >
                  <Icon className="h-4 w-4" /> {label}
                </Link>
              );
            })}
          </div>

          <p className="mt-4 px-3 text-xs font-700 uppercase tracking-wider text-muted">Pages</p>
          {GROUPS.map((group) => {
            const items = pages.filter((p) => p.group === group);
            const isOpen = open[group] ?? false;
            return (
              <div key={group}>
                <button
                  type="button"
                  onClick={() => setOpen((o) => ({ ...o, [group]: !isOpen }))}
                  aria-expanded={isOpen}
                  className={`flex min-h-11 w-full items-center gap-2 rounded-xl px-3 text-left text-sm font-700 transition-colors hover:bg-surface ${
                    group === activeGroup ? "text-brand-700" : "text-ink"
                  }`}
                >
                  <ChevronDown
                    className={`h-4 w-4 text-muted transition-transform duration-300 ${isOpen ? "" : "-rotate-90"}`}
                  />
                  <span className="leading-tight">{group}</span>
                  <span className="ml-auto rounded-full bg-surface-tint px-2 py-0.5 text-xs tabular-nums text-muted">
                    {items.length}
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out-expo ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="mb-1 ml-5 border-l border-line pl-2">
                      {items.map((p) => {
                        const href = `/admin/pages/${p.slug}`;
                        return (
                          <Link key={p.slug} href={href} tabIndex={isOpen ? 0 : -1} className={subCls(pathname === href)}>
                            {p.title}
                          </Link>
                        );
                      })}
                      {group === "Blog" && (
                        <Link
                          href="/admin/articles"
                          tabIndex={isOpen ? 0 : -1}
                          className={subCls(pathname.startsWith("/admin/articles"))}
                        >
                          Articles
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="mt-auto flex flex-col gap-1 border-t border-line pt-4">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center gap-2.5 rounded-xl px-3 text-sm font-700 text-ink-light transition-colors hover:bg-brand-50 hover:text-brand-700"
          >
            <ExternalLink className="h-4 w-4" /> View live site
          </a>
          <button
            onClick={logout}
            className="flex min-h-11 items-center gap-2.5 rounded-xl px-3 text-sm font-700 text-rust-600 transition-colors hover:bg-rust-50"
          >
            <LogOut className="h-4 w-4" /> Log out
          </button>
        </div>
      </aside>
    </>
  );
}
