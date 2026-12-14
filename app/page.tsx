/* eslint-disable @next/next/no-img-element */
import Schedule from "./_components/Schedule";
import SiteFooter from "./_components/SiteFooter";
import SiteHeader from "./_components/SiteHeader";
import Tickets from "./_components/Tickets";
import TopicChips from "./_components/TopicChips";
import HeroVideo from "./_components/HeroVideo";
import TiltBadge from "./_components/TiltBadge";
import SponsorStrip from "./_components/SponsorStrip";
import LoadingNidc2027 from "./_components/LoadingNidc2027";
import TalksPlayer from "./_components/TalksPlayer";
import { TALKS_2026, TALKS_2026_PLAYLIST } from "./_data/talks2026";

const REGISTER_INTEREST = "https://ti.to/nidc/nidc-2026-10th-anniversary#register-interest";

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      {/* ================= HERO ================= */}
      <section className="hero" id="hero">
        <HeroVideo />

        <div className="wrap">
          <TiltBadge href={REGISTER_INTEREST}>NIDC 2027 · Coming soon</TiltBadge>

          <h1>
            Technical talks, great craic,{" "}
            <span className="nobr">
              <span className="hl tilt-flat">tech community</span>.
            </span>
          </h1>

          <p className="for-nerds">
            This one is for the{" "}
            <span className="nobr">
              <span className="hl tilt-r">nerds</span>.
            </span>
          </p>

          <p className="when">Thanks a million to everyone who made 2026 happen.</p>

          <div className="btn-row">
            <a className="btn btn-primary" href={REGISTER_INTEREST}>
              Put me down for 2027
            </a>
            <a className="btn btn-secondary" href="#sponsor">
              Sponsor 2027
            </a>
          </div>
        </div>

        <div className="hero-sponsor">
          <span className="hero-sponsor-label">2026 Headline Sponsor</span>
          <img src="/images/sponsors/gearset-white.svg" alt="Gearset" />
        </div>
      </section>

      {/* ================= MAIN ================= */}
      <main id="main-content">

        {/* ----- TALKS ----- */}
        <section className="section" id="talks">
          <div className="wrap">
            <div className="section-centered">
              <h2 className="sec-title">
                Missed 2026? <span className="hl">Catch up</span> here
              </h2>
              <p className="sec-lead">
                All 38 talks and lightning talks, from Quarkus to quantum to Pokémon Red.
              </p>
            </div>
            <TalksPlayer talks={TALKS_2026} playlist={TALKS_2026_PLAYLIST} />
          </div>
        </section>

        {/* ----- NIDC 2027 LOADING ----- */}
        <section className="section">
          <div className="wrap">
            <LoadingNidc2027 />
          </div>
        </section>

        {/* ----- CALL FOR SPONSORS ----- */}
        <section className="section" id="sponsor">
          <div className="wrap section-split media-left">
            <div>
              <h2 className="sec-title">
                Put your brand in the <span className="hl">room</span>.
              </h2>
              <p className="sec-body">
                Get in touch at <a href="mailto:sponsors@nidevconf.com">sponsors@nidevconf.com</a>
              </p>
            </div>
            <div className="section-media single">
              <img
                src="/images/sponsors.jpg"
                width="1600"
                height="1066"
                loading="lazy"
                alt="Attendees chatting at a village stand at NIDC 2025"
              />
            </div>
          </div>
        </section>

        <SponsorStrip />

        {/* ----- CALL FOR VILLAGES ----- */}
        <section className="section" id="village">
          <div className="wrap section-split">
            <div>
              <h2 className="sec-title">
                Run a <span className="hl">village</span>
              </h2>
              <p className="sec-body">
                Villages are themed, hands-on spaces run by the community — making, kids&apos;
                coding, cyber, games and more. Got an idea for one? We&apos;d love to host it.
              </p>
              <div className="btn-row">
                <a className="btn btn-primary" href="https://forms.gle/2zWFfxfsPCfqbrCa7">
                  Propose a village <span className="arrow">→</span>
                </a>
              </div>
            </div>
            <div className="section-media single">
              <img
                src="/images/village.jpg"
                width="1600"
                height="1066"
                loading="lazy"
                alt="An attendee works at a laptop beside a desktop 3D printer and reels of filament at an NIDC village stand"
              />
            </div>
          </div>
        </section>

        {/* ----- SPEAKERS & VOLUNTEERS: calls not open yet ----- */}
        <section className="section calls-later">
          <div className="wrap section-centered">
            <p className="sec-body">
              Fancy speaking or volunteering at NIDC 2027? Calls open later in the year.{" "}
              <a href="https://www.linkedin.com/company/nidevconf">Follow us on LinkedIn</a> to
              hear first.
            </p>
          </div>
        </section>

        {/* ----- STATEMENT BAND ----- */}
        <section className="statement" aria-label="Organised by practitioners, run by volunteers">
          <div className="wrap">
            <h2>
              Organised by{" "}
              <span className="nobr">
                <span className="hl">Practitioners</span>,
              </span>{" "}
              run by{" "}
              <span className="nobr">
                <span className="hl hl-y">Volunteers</span>.
              </span>
            </h2>
            <figure className="statement-photo">
              <img
                src="/images/volunteers/volunteers-2026.jpg"
                width="2000"
                height="1333"
                loading="lazy"
                alt="The NIDC volunteer team in pink shirts cheering in the International Convention Centre Belfast foyer"
              />
            </figure>
          </div>
        </section>

      </main>

      <SiteFooter />
    </>
  );
}
