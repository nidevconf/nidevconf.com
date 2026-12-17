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

        {/* ----- TALKS & WORKSHOPS ----- */}
        <section className="section" id="talks">
          <div className="wrap section-split">
            <div>
              <h2 className="sec-title">
                Talks and <span className="hl">workshops</span>
              </h2>
              <p className="sec-body">
                Technical talks and hands-on workshops on software, cloud, Pokemon, data, design, Irish trad music, security, AI, spicy incidents and everything in between.
                Thank you to every speaker and workshop host who shared their know-how in 2026.
              </p>
            </div>
            <div className="section-media pair">
              <img
                src="/images/home-talk.jpg"
                width="750"
                height="1000"
                loading="lazy"
                alt="A speaker smiles out at the audience from the NIDC podium on the main stage at ICC Belfast"
              />
              <img
                src="/images/home-workshop.jpg"
                width="750"
                height="1000"
                loading="lazy"
                alt="A workshop host points to the pin labels of a Pimoroni Pico Plus 2 board on the projector screen"
              />
            </div>
          </div>
        </section>

        {/* ----- CALL FOR VILLAGES ----- */}
        <section className="section" id="village">
          <div className="wrap section-split media-left">
            <div>
              <h2 className="sec-title">
                Community <span className="hl">villages</span>
              </h2>
              <p className="sec-body">
                Villages are themed, hands-on spaces run by the community — making, kids&apos;
                coding, cyber, games and more. Huge thanks to everyone who ran a village in
                2026: you brought out everyone&apos;s inner child. Got an idea for one? We&apos;d love to host it.
              </p>
            </div>
            <div className="section-media single">
              <img
                src="/images/village-maker.jpg"
                width="1600"
                height="1066"
                loading="lazy"
                alt="An attendee plays a pixel-art game on a monitor at the All Island Maker Mob village stand, surrounded by 3D-printed models and crochet"
              />
            </div>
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
                alt="The NIDC 2026 volunteers in pink shirts and organisers in light blue, gathered beside a Christmas tree in the ICC Belfast foyer"
              />
            </figure>
          </div>
        </section>

        {/* ----- SPEAKERS & VOLUNTEERS: calls not open yet ----- */}
        <section className="section calls-later">
          <div className="wrap section-centered">
            <p className="sec-body">
              Fancy speaking, volunteering or running a village at NIDC 2027? Calls open later
              in the year.{" "}
              <a href="https://www.linkedin.com/company/nidevconf">Follow us on LinkedIn</a> to
              hear first.
            </p>
          </div>
        </section>

        {/* ----- CALL FOR SPONSORS ----- */}
        <section className="section" id="sponsor">
          <div className="wrap section-split">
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
                alt="An attendee plays a Space Invaders arcade machine at the Gearset sponsor stand while Gearset staff chat with visitors"
              />
            </div>
          </div>
        </section>

        {/* ----- 2026 SPONSORS ----- */}
        <SponsorStrip />

        {/* ----- NIDC 2027 LOADING ----- */}
        <section className="section">
          <div className="wrap">
            <LoadingNidc2027 />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
