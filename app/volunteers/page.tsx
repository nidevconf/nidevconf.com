/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Lightbox from "../_components/Lightbox";
import SiteFooter from "../_components/SiteFooter";
import SiteHeader from "../_components/SiteHeader";

const description =
  "NIDC is run by volunteers. Applications for NIDC 2027 open later in the year, with a free ticket and a snazzy t-shirt for every volunteer.";

export const metadata: Metadata = {
  title: "Call for Volunteers",
  description,
  alternates: { canonical: "https://nidevconf.com/volunteers" },
  // openGraph does not merge with the layout's, so the image comes along again
  openGraph: {
    title: "Call for Volunteers | NIDC 2026",
    description,
    url: "https://nidevconf.com/volunteers",
    images: ["/images/volunteers.jpg"],
  },
};

export default function VolunteersPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="section call">
          <div className="wrap page-wrap">
            <p className="page-eyebrow">
              <span className="prompt">{">"}</span> volunteers
            </p>
            <h1 className="sec-title">
              Call for <span className="hl">volunteers</span>.
            </h1>
            <p className="sec-lead">
              Fancy seeing NIDC from the other side of the lanyard? Volunteers get a free ticket
              and a snazzy t-shirt, and the craic is mighty.
            </p>
            <p className="sec-lead">
              <strong>Volunteer applications for NIDC 2027 aren’t open yet.</strong>{" "}
              <a href="https://www.linkedin.com/company/nidevconf">Follow us on LinkedIn</a> and
              we’ll give you a shout when they are.
            </p>

            <figure className="statement-photo">
              <img
                src="/images/volunteers/team-2026.jpg"
                width="2000"
                height="1333"
                alt="The NIDC 2026 volunteers in pink shirts and organisers in light blue cheering with arms raised in the ICC Belfast foyer"
              />
            </figure>

            <div className="prose">
              <p>
                Organised by practitioners, run by volunteers. Every year a crew of people from
                the tech community get together on Saturday to make the conference happen. Here’s what the
                crew gets up to on the day.
              </p>
              <p>
                You’ll join a team of people who get it, and see the conference from another angle,
                behind the scenes of the event of the year for the tech community. Pink t-shirt
                included. It’s great craic.
              </p>

              <h2>What volunteers do</h2>
              <p>
                Registration desk, help desk, pointing people the right way, keeping the villages
                running, moving boxes, and putting up the signs. Everyone picks what suits
                them, and we sort the rota.
              </p>
              <Lightbox
                layout="trio"
                photos={[
                  {
                    src: "/images/volunteers/registration.jpg",
                    alt: "Two volunteers in pink NIDC shirts behind the delegate registration desk, pens laid out ready for badges",
                  },
                  {
                    src: "/images/volunteers/badges.jpg",
                    alt: "A volunteer fanning out a stack of Hello world I’m attendee badges and lanyards on the registration desk",
                    focus: "50% 40%",
                  },
                  {
                    src: "/images/volunteers/venue-map.jpg",
                    alt: "Two organisers sticking the venue map poster to the wall beside the escalator",
                  },
                ]}
              />
              <Lightbox
                photos={[
                  {
                    src: "/images/volunteers/help-desk-2026.jpg",
                    alt: "A volunteer in a pink NIDC 2026 shirt at the help desk, sorting pens from a tub while an attendee waits",
                  },
                  {
                    src: "/images/volunteers/trolley.jpg",
                    alt: "A volunteer wheeling a trolley of banners and boxes into the lift",
                  },
                  {
                    src: "/images/volunteers/coffee.jpg",
                    alt: "A volunteer chatting with an attendee at the coffee station",
                  },
                  {
                    src: "/images/volunteers/ops-room.jpg",
                    alt: "Three organisers in the ops room going over the day’s plan on a phone and a laptop",
                  },
                ]}
              />

              <h2>Hosting a track</h2>
              <p>
                Every talk track has a volunteer host. Welcome the room, introduce the speaker,
                keep time, and run the questions. No experience needed, we’ll show you the ropes.
              </p>
              <Lightbox
                hero={{
                  src: "/images/volunteers/stage-mic.jpg",
                  alt: "A track host with a microphone on the main stage under purple lights, speaking to the audience",
                }}
                photos={[
                  {
                    src: "/images/volunteers/podium-art.jpg",
                    alt: "Art at the International Convention Centre Belfast podium, mid-sentence, hands out",
                  },
                  {
                    src: "/images/volunteers/audience-2026.jpg",
                    alt: "The audience applauding at the end of a talk in the main hall",
                  },
                  {
                    src: "/images/volunteers/podium-portrait.jpg",
                    alt: "A track host smiling at the podium in front of the sponsor banner",
                    focus: "50% 30%",
                  },
                  {
                    src: "/images/volunteers/stage-art.jpg",
                    alt: "Art on stage in a pink NIDC shirt, smiling at the audience",
                  },
                ]}
              />

              <h2>The fun bit</h2>
              <p>
                Volunteering is the best way to see the conference from the inside. You spend the
                day with people who care about the same things you do, and you’re there for the
                craic after 🙂
              </p>
              <Lightbox
                hero={{
                  src: "/images/volunteers/watching.jpg",
                  alt: "Two volunteers in the front row watching the NIDC mark on the big screen before the doors open",
                }}
                photos={[
                  {
                    src: "/images/volunteers/thumbs-up.jpg",
                    alt: "Two organisers in pink shirts giving a thumbs up in the foyer",
                  },
                  {
                    src: "/images/volunteers/three-2026.jpg",
                    alt: "Three volunteers in pink NIDC 2026 shirts smiling by the window, fairy lights behind them",
                  },
                  {
                    src: "/images/volunteers/unicorn.jpg",
                    alt: "A volunteer in a pink NIDC shirt wearing a glowing unicorn horn on his cap",
                    focus: "50% 35%",
                  },
                  {
                    src: "/images/volunteers/donuts.jpg",
                    alt: "Three organisers holding up chocolate doughnuts in a supermarket",
                  },
                ]}
              />
              <Lightbox
                hero={{
                  src: "/images/volunteers/bar-blue.jpg",
                  alt: "Organisers and volunteers around a table at the after party under blue lights",
                }}
                photos={[
                  {
                    src: "/images/volunteers/bar-chat.jpg",
                    alt: "A volunteer with a pint chatting with attendees at the after party",
                  },
                  {
                    src: "/images/volunteers/dinner.jpg",
                    alt: "The organising team around a long table at the volunteers’ dinner",
                  },
                  {
                    src: "/images/volunteers/billboard-blue.jpg",
                    alt: "The team under the blue NIDC billboard: event of the year for the tech community",
                  },
                  {
                    src: "/images/volunteers/billboard-orange.jpg",
                    alt: "A group selfie in front of the orange NIDC billboard, everyone pointing at nidevconf.com",
                  },
                ]}
              />

              <h2 id="signup">Applications open later in the year</h2>
              <p>
                Volunteer applications for NIDC 2027 aren’t open yet. When they are, the sign-up
                will be right here, and there’s a free ticket and a snazzy t-shirt in it for you.{" "}
                <a href="https://www.linkedin.com/company/nidevconf">Follow us on LinkedIn</a> to
                hear first.
              </p>
              <p>
                If you have any questions, contact us at{" "}
                <a href="mailto:organisers@nidevconf.com">organisers@nidevconf.com</a>.
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
