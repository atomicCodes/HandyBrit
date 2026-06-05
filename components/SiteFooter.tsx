import Link from "next/link";
import { OWNER_NAME } from "@/lib/site";

type Props = {
  topHref?: string;
};

export function SiteFooter({ topHref = "/#top" }: Props) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-brand">Handy Brit &copy; {year}</p>
        <p className="footer-tagline">Handyman services — {OWNER_NAME}</p>
        <Link className="footer-top" href={topHref}>
          Back to top
        </Link>
      </div>
    </footer>
  );
}
