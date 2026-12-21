import type { Metadata } from "next";
import Schedule from "../../_components/Schedule";
import SiteFooter from "../../_components/SiteFooter";
import SiteHeader from "../../_components/SiteHeader";
import TopicChips from "../../_components/TopicChips";

const description =
  "The full NIDC 2026 schedule: every talk, workshop and lightning talk from Saturday 21 November 2026 at the International Convention Centre Belfast.";

export const metadata: Metadata = {
  title: "2026 Schedule",
  description,
  alternates: { canonical: "https://nidevconf.com/archive/2026-schedule" },
  // openGraph does not merge with the layout's, so the image comes along again
  openGraph: {
    title: "2026 Schedule | NIDC 2026",
    description,
    url: "https://nidevconf.com/archive/2026-schedule",
    images: ["/opengraph-image.jpg"],
  },
};

// The 2026 agenda, kept as it ran on the day. TopicChips must stay a sibling of
// Schedule: the chips light up matching talks through a CSS sibling selector.
export default function Schedule2026Page() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="section">
          <div className="wrap section-centered">
            <p className="page-eyebrow">
              <span className="prompt">{">"}</span> archive
            </p>
            <h1 className="sec-title">
              2026 <span className="hl">schedule</span>
            </h1>
            <p className="sec-lead">
              Saturday 21 November 2026 at the International Convention Centre Belfast.
            </p>
            <TopicChips />
            <p className="sec-body">
              Every talk, workshop and lightning talk from NIDC 2026. Pick a topic to highlight
              its sessions, or open one to read more.
            </p>
            <Schedule />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
