import { revalidatePath } from "next/cache";
import { guardApi } from "@/lib/admin-session";
import { saveSettings } from "@/lib/content/store";
import type { LinkValue, SiteSettings } from "@/lib/content/types";

export async function PUT(req: Request) {
  const denied = await guardApi();
  if (denied) return denied;

  let body: Partial<SiteSettings>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const links = (v: unknown): LinkValue[] =>
    Array.isArray(v)
      ? v
          .filter((n) => n && typeof n.label === "string")
          .map((n) => ({ label: String(n.label), href: String(n.href ?? "/") }))
      : [];
  const str = (v: unknown) => (typeof v === "string" ? v : "");
  const nav = links(body.nav);

  // Only short strings, keyed like the entries in site-text.ts.
  const text: Record<string, string> = {};
  if (body.text && typeof body.text === "object") {
    for (const [k, v] of Object.entries(body.text)) {
      if (/^[a-zA-Z]{1,40}$/.test(k) && typeof v === "string") text[k] = v.slice(0, 600);
    }
  }

  const settings: SiteSettings = {
    whatsappNumber: String(body.whatsappNumber ?? "").trim(),
    whatsappMessage: String(body.whatsappMessage ?? ""),
    whatsappCatalogueUrl: String(body.whatsappCatalogueUrl ?? ""),
    flowerBedsYoutubeUrl: String(body.flowerBedsYoutubeUrl ?? ""),
    snbsPlaylistUrl: String(body.snbsPlaylistUrl ?? ""),
    nav,
    footerTagline: String(body.footerTagline ?? ""),
    // These were shown in the admin but dropped here until December 2026.
    location: str(body.location),
    phone: str(body.phone),
    email: str(body.email),
    instagramUrl: str(body.instagramUrl),
    linkedinUrl: str(body.linkedinUrl),
    youtubeUrl: str(body.youtubeUrl),
    facebookUrl: str(body.facebookUrl),
    logo: str(body.logo),
    footerLogo: str(body.footerLogo),
    footerExplore: links(body.footerExplore),
    footerSolutions: links(body.footerSolutions),
    text,
  };

  try {
    await saveSettings(settings);
  } catch (err) {
    console.error("[admin] saveSettings failed", err);
    return Response.json({ error: "Could not save settings." }, { status: 500 });
  }

  revalidatePath("/", "layout");
  return Response.json({ ok: true });
}
