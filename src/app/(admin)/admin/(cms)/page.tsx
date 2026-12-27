import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileText,
  LayoutTemplate,
  Newspaper,
  Pencil,
  Settings,
} from "lucide-react";
import { checkBackend, getSettings, lastEdited, listPages } from "@/lib/content/store";
import { isLiveBackend } from "@/lib/content/repository";
import { GROUPS } from "@/lib/content/site-map";
import { loadArticles } from "@/lib/blog/store";
import { SEED_SETTINGS } from "@/lib/content/seed";
import { CountUp, FillBar, FillRing } from "@/components/admin/motion";

export const dynamic = "force-dynamic";

function when(iso?: string) {
  if (!iso) return "Original content";
  const d = new Date(iso);
  return `Edited ${d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}`;
}

export default async function DashboardPage() {
  const pages = listPages();
  const live = isLiveBackend();
  const [edited, settings, articles, backend] = await Promise.all([
    lastEdited(pages.map((p) => p.slug)),
    getSettings(),
    loadArticles(),
    checkBackend(),
  ]);
  const published = articles.filter((a) => a.status === "published").length;
  const drafts = articles.filter((a) => a.status === "draft").length;

  const checklist = [
    { ok: settings.whatsappNumber !== SEED_SETTINGS.whatsappNumber, label: "Real WhatsApp number" },
    { ok: Boolean(settings.phone?.trim()), label: "Phone number (footer)" },
    { ok: Boolean(settings.email?.trim()), label: "Email address (footer)" },
    {
      ok: Boolean(settings.instagramUrl || settings.linkedinUrl || settings.youtubeUrl || settings.facebookUrl),
      label: "At least one social media link",
    },
    { ok: settings.whatsappCatalogueUrl !== SEED_SETTINGS.whatsappCatalogueUrl, label: "WhatsApp catalogue link" },
    { ok: settings.flowerBedsYoutubeUrl !== SEED_SETTINGS.flowerBedsYoutubeUrl, label: "Flower beds video link" },
    { ok: Boolean(settings.snbsPlaylistUrl?.trim()), label: "Say No to Bare Soil YouTube playlist link" },
    { ok: published >= 1, label: "At least one published blog article" },
  ];
  const todo = checklist.filter((c) => !c.ok).length;

  const done = checklist.length - todo;
  const editedCount = Object.keys(edited).length;
  const today = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  /** Stagger index for the rise-in of each block. */
  const at = (i: number) => ({ "--i": i }) as React.CSSProperties;

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:p-8">
      <header className="hero-rise mb-6 sm:mb-8" style={at(0)}>
        <p className="text-xs font-700 uppercase tracking-[0.14em] text-muted">{today}</p>
        <h1 className="mt-1.5 font-display text-[1.75rem] font-800 tracking-[-0.02em] text-ink sm:text-3xl">
          Welcome back
        </h1>
        <p className="mt-1 max-w-[46ch] text-ink-light">
          Every page on the EcoMulch website can be edited here. Changes go live as soon as you save.
        </p>
      </header>

      {!backend.ok && (
        <div role="alert" className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
          <strong>The content database can&apos;t be reached, so edits won&apos;t save.</strong> The public
          site is showing its built-in content in the meantime. Check the Supabase project URL and secret key
          in the hosting settings, and that <code>supabase/migrations/0001_cms.sql</code> has been run (see{" "}
          <code>ADMIN_SETUP.md</code>).
          <span className="mt-2 block font-mono text-xs text-red-800">Error: {backend.message}</span>
        </div>
      )}

      {!live && (
        <div className="hero-rise mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900" style={at(1)}>
          <strong>Preview mode.</strong> You&apos;re editing against local files (great for testing). To
          make this a live, always-on admin that saves to a database, connect Supabase — see{" "}
          <code>ADMIN_SETUP.md</code>.
        </div>
      )}

      {/* At a glance */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:mb-8 sm:gap-4 lg:grid-cols-3">
        <div className="hero-rise rounded-2xl border border-line bg-white p-4 shadow-soft sm:p-5" style={at(2)}>
          <p className="text-sm font-600 text-muted">Pages</p>
          <p className="mt-1 font-display text-[2rem] font-800 leading-none tracking-[-0.02em] text-ink sm:text-4xl">
            <CountUp value={pages.length} />
          </p>
          <div className="mt-3">
            <FillBar percent={(editedCount / Math.max(1, pages.length)) * 100} label="Pages edited in the admin" />
          </div>
          <p className="mt-1.5 text-xs text-muted">{editedCount} edited in the admin</p>
        </div>

        <Link
          href="/admin/articles"
          className="hero-rise lift group rounded-2xl border border-line bg-white p-4 shadow-soft transition-colors hover:border-brand-200 sm:p-5"
          style={at(3)}
        >
          <p className="flex items-center justify-between text-sm font-600 text-muted">
            Blog articles <ArrowRight className="h-4 w-4 text-brand-600 transition-transform group-hover:translate-x-1" />
          </p>
          <p className="mt-1 font-display text-[2rem] font-800 leading-none tracking-[-0.02em] text-ink sm:text-4xl">
            <CountUp value={published} delay={120} />
          </p>
          <p className="mt-3 text-xs text-muted">
            published · {drafts} draft{drafts === 1 ? "" : "s"}
          </p>
        </Link>

        <Link
          href="/admin/settings"
          className={`hero-rise lift group col-span-2 flex items-center gap-4 rounded-2xl border p-4 shadow-soft transition-colors sm:p-5 lg:col-span-1 ${
            todo ? "border-amber-200 bg-amber-50/60 hover:border-amber-300" : "border-line bg-white hover:border-brand-200"
          }`}
          style={at(4)}
        >
          <span className="relative grid shrink-0 place-items-center">
            <FillRing percent={(done / checklist.length) * 100} size={64} />
            <span className="absolute text-sm font-800 tabular-nums text-ink">
              {Math.round((done / checklist.length) * 100)}%
            </span>
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex items-center justify-between text-sm font-600 text-muted">
              Ready to launch <ArrowRight className="h-4 w-4 text-brand-600 transition-transform group-hover:translate-x-1" />
            </span>
            <span className="mt-1 block font-display text-xl font-800 text-ink">
              <CountUp value={done} delay={200} /> of {checklist.length} done
            </span>
            <span className="block text-xs text-muted">{todo ? `${todo} still to fill in` : "All set"}</span>
          </span>
        </Link>
      </div>

      {todo > 0 && (
        <section className="hero-rise mb-8 rounded-2xl border border-line bg-white p-4 shadow-soft sm:p-5" style={at(5)}>
          <div className="flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 font-display text-base font-800 text-ink">
              <AlertTriangle className="h-4 w-4 text-amber-600" /> Launch checklist
            </h2>
            <span className="text-sm font-700 tabular-nums text-muted">
              {done}/{checklist.length}
            </span>
          </div>
          <div className="mt-3">
            <FillBar percent={(done / checklist.length) * 100} tone="amber" delay={350} label="Launch checklist progress" />
          </div>
          <p className="mt-2 text-xs text-muted">
            These still use placeholders or are empty. Most are filled in under Site settings.
          </p>
          <ul className="mt-3 grid gap-x-4 sm:grid-cols-2">
            {checklist.map((c, i) => (
              <li
                key={c.label}
                className="hero-rise flex min-h-10 items-center gap-2.5 text-sm"
                style={at(6 + i * 0.6)}
              >
                {c.ok ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-600" />
                ) : (
                  <span className="h-4 w-4 shrink-0 rounded-full border-2 border-amber-400" />
                )}
                <span className={c.ok ? "text-muted line-through" : "text-ink"}>{c.label}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Site map */}
      <section>
        <h2 className="mb-1 flex items-center gap-2 text-sm font-700 uppercase tracking-wider text-muted">
          <FileText className="h-4 w-4" /> Pages
        </h2>
        <p className="mb-4 text-sm text-ink-light">
          <LayoutTemplate className="mr-1 inline h-3.5 w-3.5 text-brand-600" />
          <strong className="font-700">Flexible</strong> pages let you add, remove and reorder sections.{" "}
          <Pencil className="ml-2 mr-1 inline h-3.5 w-3.5 text-muted" />
          <strong className="font-700">Fixed-design</strong> pages keep their layout, but every text, photo,
          link and list item is editable.
        </p>
        <div className="grid gap-4 sm:gap-5 lg:grid-cols-2">
          {GROUPS.map((group, gi) => {
            const items = pages.filter((p) => p.group === group);
            return (
              <div
                key={group}
                className="hero-rise overflow-hidden rounded-2xl border border-line bg-white shadow-soft"
                style={at(8 + gi)}
              >
                <h3 className="flex items-center justify-between border-b border-line bg-surface-tint px-4 py-3 font-display text-base font-800 text-ink sm:px-5">
                  {group}
                  <span className="rounded-full bg-white px-2 py-0.5 text-xs font-700 tabular-nums text-muted">
                    {items.length}
                  </span>
                </h3>
                <ul className="divide-y divide-line">
                  {items.map((p) => (
                    <li key={p.slug} className="flex items-center gap-3 pl-4 pr-2 sm:pl-5">
                      {p.kind === "blocks" ? (
                        <LayoutTemplate className="h-4 w-4 shrink-0 text-brand-600" aria-label="Flexible page" />
                      ) : (
                        <Pencil className="h-4 w-4 shrink-0 text-muted" aria-label="Fixed-design page" />
                      )}
                      <Link
                        href={`/admin/pages/${p.slug}`}
                        className="min-w-0 flex-1 py-3 transition-colors hover:text-brand-700"
                      >
                        <span className="block truncate text-sm font-700 text-ink">{p.title}</span>
                        <span className="block text-xs text-muted">{when(edited[p.slug])}</span>
                      </Link>
                      <a
                        href={p.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${p.title}`}
                        className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </li>
                  ))}
                  {group === "Blog" && (
                    <li>
                      <Link
                        href="/admin/articles"
                        className="flex items-center gap-3 py-3 pl-4 pr-5 transition-colors hover:bg-surface-tint sm:pl-5"
                      >
                        <Newspaper className="h-4 w-4 shrink-0 text-brand-600" />
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-700 text-ink">Articles</span>
                          <span className="block text-xs text-muted">Write, publish and organise blog articles</span>
                        </span>
                        <ArrowRight className="h-4 w-4 text-brand-600" />
                      </Link>
                    </li>
                  )}
                </ul>
              </div>
            );
          })}

          <div
            className="hero-rise overflow-hidden rounded-2xl border border-line bg-white shadow-soft"
            style={at(8 + GROUPS.length)}
          >
            <h3 className="border-b border-line bg-surface-tint px-4 py-3 font-display text-base font-800 text-ink sm:px-5">
              Whole site
            </h3>
            <ul className="divide-y divide-line">
              <li>
                <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-surface-tint sm:px-5">
                  <Settings className="h-4 w-4 text-brand-600" />
                  <span className="flex-1">
                    <span className="block text-sm font-700 text-ink">Site settings</span>
                    <span className="block text-xs text-muted">Menu, WhatsApp, footer contacts and social links</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-brand-600" />
                </Link>
              </li>
              <li>
                <a
                  href="/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-3 px-4 py-3 transition-colors hover:bg-surface-tint sm:px-5"
                >
                  <ExternalLink className="h-4 w-4 text-brand-600" />
                  <span className="flex-1 text-sm font-700 text-ink">View live site</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
