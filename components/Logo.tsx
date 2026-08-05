import { site } from "@/content/site";

/** The wordmark. The caret is the brand — it lifts on hover. */
export default function Logo({ href = "/" }: { href?: string }) {
  return (
    <a className="logo" href={href} aria-label={`${site.name} — home`}>
      bhop
      <span aria-hidden="true">^</span>
      studio
    </a>
  );
}
