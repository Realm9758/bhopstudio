import { site } from "@/content/site";

/** The wordmark. The caret is the brand, and it lifts on hover. */
export default function Logo({ href = "/" }: { href?: string }) {
  return (
    <a className="logo" href={href} aria-label={`${site.name} home`}>
      bhop
      <span aria-hidden="true">^</span>
      studio
    </a>
  );
}
