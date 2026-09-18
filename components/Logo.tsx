import { site } from "@/content/site";
import { Caret } from "@/components/Icons";

/** The wordmark: bhop^studio, the caret raised between the two halves. */
export default function Logo({ href = "/", className = "" }: { href?: string; className?: string }) {
  return (
    <a className={`logo ${className}`} href={href} aria-label={`${site.name} home`}>
      bhop
      <Caret className="logo__caret" />
      studio
    </a>
  );
}
