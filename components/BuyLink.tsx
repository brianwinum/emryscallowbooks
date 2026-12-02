import { amazonHref } from "@/content/config";

/** Amazon (Kindle) link. href="#" + data-asin-link="pending" until the ASIN is set. */
export function BuyLink({ className, children }: { className?: string; children: React.ReactNode }) {
  const { href, pending } = amazonHref();
  return (
    <a
      className={className}
      href={href}
      data-asin-link={pending ? "pending" : "live"}
      {...(pending ? {} : { rel: "noopener", target: "_blank" })}
    >
      {children}
    </a>
  );
}
