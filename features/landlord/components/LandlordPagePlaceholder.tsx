import Link from "next/link";
import { ArrowRight, Buildings } from "@phosphor-icons/react/dist/ssr";

export function LandlordPagePlaceholder({ eyebrow, title, description, actionHref, actionLabel }: { eyebrow: string; title: string; description: string; actionHref?: string; actionLabel?: string }) {
  return <section className="landlordPlaceholderPage" aria-labelledby="landlord-page-title"><div className="landlordPageIntro"><p className="sectionKicker">{eyebrow}</p><h2 id="landlord-page-title">{title}</h2><p>{description}</p></div><div className="landlordPlaceholderCard"><span className="landlordPlaceholderIcon"><Buildings size={28} weight="duotone" /></span><div><h3>Coming in the next milestone</h3><p>This screen is part of the frontend-only landlord portal foundation. Management workflows will be added incrementally.</p></div>{actionHref && actionLabel ? <Link className="statusButton" href={actionHref}>{actionLabel}<ArrowRight size={16} /></Link> : null}</div></section>;
}
