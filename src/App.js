import { motion, useScroll, useTransform } from "framer-motion";

export default function App() {
  const { scrollYProgress } = useScroll();
  const gridY = useTransform(scrollYProgress, [0, 1], [0, -220]);
  const glowOneY = useTransform(scrollYProgress, [0, 1], [0, 260]);
  const glowTwoY = useTransform(scrollYProgress, [0, 1], [0, -220]);

  const sections = [
    {
      title: "The Core Claim",
      label: "Visual rhetoric",
      text:
        "Anti-war movements like Code Pink gain visibility through powerful visual rhetoric and social media, but dominant pro-war narratives still shape public understanding of conflict more strongly.",
      image: "/images/Code_Pink_CoreClaim.png",
      alt: "Code Pink protest at the White House with anti-war signs",
      caption:
        "Code Pink places anti-war rhetoric directly in front of political power, making protest visual, public, and confrontational.",
    },
    {
      title: "Why Code Pink Stands Out",
      label: "Political spectacle",
      text:
        "Bright pink clothing, protest signs, theatrical demonstrations, and emotionally charged slogans shift attention away from abstract ideas like national security and toward the human cost of war.",
      image: "/images/codepink-banner.png",
      alt: "Code Pink women for peace banner and protest visuals",
      caption:
        "The group’s bright pink identity makes its message memorable and turns protest itself into visual rhetoric.",
    },
    {
      title: "Why Visibility Is Not Enough",
      label: "Media framing",
      text:
        "Media systems often reinforce official government frames such as security, defense, and retaliation. That makes anti-war rhetoric harder to sustain, even when activists are highly visible.",
      image: "/images/medea_arrested.png",
      alt: "Code Pink protester removed from a political event",
      caption:
        "Even when protest is visible, dominant media framing can still shape how the public interprets dissent.",
    },
    {
      title: "The Iran War Example",
      label: "Current conflict",
      text:
        "The current war in Iran shows how quickly civilian suffering can be overshadowed by narratives of strategic necessity. Competing messages circulate online, but not all messages carry equal power.",
      image: "/images/codepink-night.png",
      alt: "Night protest with Code Pink activists holding signs about Iran",
      caption:
        "The Iran war creates urgency by showing how anti-war messages compete against narratives of retaliation and threat.",
    },
  ];

  const sourceCards = [
    {
      type: "Academic source",
      title: "A Quiet Road to War",
      note: "Explains how state-aligned media reinforces official war narratives and limits dissent.",
      link: "https://www.proquest.com/docview/305212388/FE95FB98423F40CEPQ/2?%20Theses&accountid=28932&sourcetype=Dissertations%20#",
    },
    {
      type: "Academic source",
      title: "Social Media Effects",
      note: "Shows how digital platforms amplify ideology and allow dominant perspectives to spread quickly.",
      link: "https://link.springer.com/chapter/10.1007/978-3-030-36525-7_5",
    },
    {
      type: "Academic source",
      title: "Social Movements in MENA",
      note: "Supports the claim that activism spreads through networked communication and public discourse.",
      link: "https://www.proquest.com/docview/2447532206/D2A1A013D30F4D5FPQ/2?accountid=28932&sourcetype=Scholarly%20Journals",
    },
    {
      type: "Primary source",
      title: "Code Pink Protests",
      note: "Provides the visual rhetoric that anchors the argument about protest, attention, and persuasion.",
      link: "https://www.codepink.org/act",
    },
  ];

  const evidenceItems = [
    {
      type: "Protest visual",
      title: "Code Pink at the White House",
      body:
        "This image places anti-war rhetoric at the literal doorstep of political power, turning protest into confrontation.",
      image: "/images/codepink-whitehouse.png",
      alt: "Code Pink protest at White House",
    },
    {
      type: "Rhetorical pattern",
      title: "Security and retaliation framing",
      body:
        "Civilian suffering often receives less emphasis than language about defense, retaliation, and threat.",
      image: "/images/CodePink_funeral.png",
      alt: "Code Pink funeral-style protest image",
    },
    {
      type: "Current conflict",
      title: "Iran as the central case study",
      body:
        "The ongoing war in Iran shows how anti-war rhetoric collides with media systems that privilege official framing.",
      image: "/images/iran-protest-crowd.png",
      alt: "Iran protest crowd",
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-neutral-950 text-white">
      {/* Scroll progress bar */}
      <motion.div
        className="fixed left-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-fuchsia-500 via-pink-400 to-fuchsia-300 shadow-[0_0_18px_rgba(217,70,239,0.75)]"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Animated page background */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-neutral-950" />
      <motion.div
        className="pointer-events-none fixed inset-0 -z-10 opacity-40"
        style={{ y: gridY }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(236,72,153,0.16),transparent_28%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:90px_90px] opacity-[0.02]" />
      </motion.div>

      {/* Subtle media-noise texture */}
      <div className="pointer-events-none fixed inset-0 z-0 opacity-[0.045] mix-blend-screen bg-[radial-gradient(circle,rgba(255,255,255,0.95)_1px,transparent_1px)] bg-[size:6px_6px]" />

      {/* Floating signal glows */}
      <motion.div
        className="pointer-events-none fixed -left-24 top-1/4 z-0 h-72 w-72 rounded-full bg-fuchsia-500/15 blur-3xl"
        style={{ y: glowOneY }}
        animate={{ x: [0, 25, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none fixed -right-24 bottom-1/4 z-0 h-96 w-96 rounded-full bg-pink-500/10 blur-3xl"
        style={{ y: glowTwoY }}
        animate={{ x: [0, -30, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <nav className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 rounded-full border border-white/10 bg-black/35 p-3 text-xs font-semibold text-neutral-300 shadow-2xl shadow-black/30 backdrop-blur-md md:flex">
        <a href="#claim" className="rounded-full px-3 py-2 transition hover:bg-fuchsia-500/20 hover:text-fuchsia-200">
          Claim
        </a>
        <a href="#evidence" className="rounded-full px-3 py-2 transition hover:bg-fuchsia-500/20 hover:text-fuchsia-200">
          Evidence
        </a>
        <a href="#rhetoric" className="rounded-full px-3 py-2 transition hover:bg-fuchsia-500/20 hover:text-fuchsia-200">
          Rhetoric
        </a>
        <a href="#sources" className="rounded-full px-3 py-2 transition hover:bg-fuchsia-500/20 hover:text-fuchsia-200">
          Sources
        </a>
      </nav>

      <section className="relative z-10 overflow-hidden border-b border-white/10 bg-gradient-to-b from-fuchsia-950/80 via-neutral-950/95 to-neutral-950/90 px-6 py-24 md:py-32">
        <motion.div
          className="absolute left-10 top-12 h-56 w-56 rounded-full bg-fuchsia-500/20 blur-3xl"
          animate={{ y: [0, 25, 0], x: [0, 10, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-8 right-10 h-72 w-72 rounded-full bg-pink-500/15 blur-3xl"
          animate={{ y: [0, -30, 0], x: [0, -12, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-5xl text-center"
        >
          <p className="mb-5 inline-block rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-5 py-2 text-sm text-fuchsia-200 shadow-lg shadow-fuchsia-900/20">
            English 102 • Project Three
          </p>

          <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
            Framing War
          </h1>

          <p className="mt-4 text-xl text-neutral-300 md:text-2xl">
            Media Power and the Limits of Anti-War Rhetoric
          </p>

          <p className="mx-auto mt-8 max-w-3xl text-base leading-8 text-neutral-300 md:text-lg">
            Anti-war movements can gain attention through visual rhetoric,
            social media, and emotionally powerful protest, but dominant media
            systems still shape public understanding of war more forcefully.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="#claim"
              className="rounded-full bg-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-fuchsia-900/30 transition hover:scale-[1.03] hover:bg-fuchsia-400"
            >
              Start the Argument
            </a>
            <a
              href="#evidence"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
            >
              See Evidence
            </a>
          </div>
        </motion.div>
      </section>

      <section
        id="claim"
        className="relative z-10 mx-auto max-w-7xl px-6 py-16 md:py-20"
      >
        <motion.div
          className="grid gap-7 md:grid-cols-2"
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.15 }}
          transition={{ staggerChildren: 0.1 }}
        >
          {sections.map((section) => (
            <motion.div
              key={section.title}
              variants={fadeUp}
              whileHover={{ y: -8, rotateX: 1.5, rotateY: -1.5 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/30 backdrop-blur-sm transition hover:border-fuchsia-400/35 hover:shadow-fuchsia-900/20"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={section.image}
                  alt={section.alt}
                  className="h-full w-full object-cover object-center transition duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />
                <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/35 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-fuchsia-200 backdrop-blur-sm">
                  {section.label}
                </div>
              </div>

              <div className="p-6 md:p-7">
                <h2 className="text-3xl font-bold text-white">
                  {section.title}
                </h2>
                <p className="mt-4 text-lg leading-8 text-neutral-300">
                  {section.text}
                </p>
                <p className="mt-5 text-sm leading-7 text-fuchsia-300/85">
                  {section.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="relative z-10 border-y border-white/10 bg-white/[0.02] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.2 }}
            variants={fadeUp}
            className="overflow-hidden rounded-[2rem] border border-fuchsia-400/20 bg-gradient-to-r from-fuchsia-500/10 via-white/[0.03] to-pink-500/10 p-8 shadow-2xl shadow-black/20 backdrop-blur-sm md:p-10"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-fuchsia-300">
              Animated takeaway
            </p>

            <div className="mt-5 overflow-hidden">
              <motion.div
                className="text-3xl font-bold leading-tight text-white md:text-5xl"
                animate={{ x: [0, 18, 0] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                Visibility is not the same thing as influence.
              </motion.div>
            </div>

            <p className="mt-5 max-w-3xl text-base leading-8 text-neutral-300 md:text-lg">
              Code Pink can interrupt, provoke, and humanize war, but dominant
              media framing still decides which narratives feel official,
              rational, or legitimate.
            </p>
          </motion.div>
        </div>
      </section>

      <section
        id="evidence"
        className="relative z-10 mx-auto max-w-7xl px-6 py-16 md:py-20"
      >
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.18 }}
          variants={fadeUp}
          className="max-w-3xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-fuchsia-300">
            Evidence gallery
          </p>

          <h2 className="mt-3 text-4xl font-bold md:text-5xl">
            Text, visuals, and movement working together
          </h2>

          <p className="mt-5 text-lg leading-8 text-neutral-300">
            Protest images, a rhetorical quote card, and current-conflict
            visuals build the same argument through different modes.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-7 lg:grid-cols-3">
          {evidenceItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.18 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -7, scale: 1.015 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/90 shadow-xl shadow-black/20 backdrop-blur-sm transition hover:border-fuchsia-400/35 hover:shadow-fuchsia-900/20"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="h-64 w-full object-cover object-center"
              />

              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-fuchsia-300">
                  {item.type}
                </p>
                <h3 className="mt-3 text-2xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-4 text-base leading-8 text-neutral-300">
                  {item.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="rhetoric" className="relative z-10 mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.15 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-xl shadow-black/20 backdrop-blur-sm"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-fuchsia-300">
              Rhetorical focus
            </p>

            <h2 className="mt-3 text-4xl font-bold">How persuasion works</h2>

            <div className="mt-8 space-y-5 text-neutral-300">
              <p className="text-lg leading-8">
                <span className="font-semibold text-white">Pathos:</span>{" "}
                Civilian suffering, especially in the Iran war, is centered to
                challenge abstract justifications for military action.
              </p>

              <p className="text-lg leading-8">
                <span className="font-semibold text-white">
                  Visual rhetoric:
                </span>{" "}
                Code Pink’s bright pink aesthetic, protest signs, and theatrical
                demonstrations make anti-war rhetoric memorable and disruptive.
              </p>

              <p className="text-lg leading-8">
                <span className="font-semibold text-white">Exigence:</span> The
                current war in Iran creates present-day urgency and shows that
                the conflict between war rhetoric and anti-war discourse is
                ongoing.
              </p>

              <p className="text-lg leading-8">
                <span className="font-semibold text-white">Audience:</span> The
                argument is designed for a classroom audience while remaining
                accessible to a broader public.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            whileHover={{ y: -7, scale: 1.015 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/90 shadow-xl shadow-black/20 backdrop-blur-sm transition hover:border-fuchsia-400/35 hover:shadow-fuchsia-900/20"
          >
            <div className="relative h-80 overflow-hidden">
              <video
                className="h-full w-full object-cover"
                src="/videos/hegseth.mp4"
                controls
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/35 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-fuchsia-200 backdrop-blur-sm">
                Press briefing
              </div>
            </div>

            <div className="p-7">
              <h3 className="text-3xl font-bold">
                Why the Iran war matters here
              </h3>

              <p className="mt-4 text-lg leading-8 text-neutral-300">
                A reporter presses for accountability after a strike on a girls’
                school in Iran. The response shifts to language like “we’re
                investigating” instead of directly addressing responsibility.
                This moment shows how official rhetoric reframes the event,
                moving attention away from civilian harm and toward controlled,
                institutional messaging.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-6 py-16 md:py-20">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.15 }}
          variants={fadeUp}
          className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-xl shadow-black/20 backdrop-blur-sm"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-fuchsia-300">
            Moving visual rhetoric
          </p>

          <h2 className="mt-3 text-4xl font-bold md:text-5xl">
            Protest becomes more persuasive when it moves
          </h2>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-neutral-300">
            The video captures protest as collective action in motion. Chants,
            movement, and crowd energy intensify the message, making anti-war
            rhetoric immediate, confrontational, and difficult to dismiss.
          </p>

          <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-black shadow-2xl shadow-black/40">
            <div className="aspect-video">
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/UUlHxhL8B_g"
                title="CODEPINK Peace with Iran video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          <p className="mt-5 text-sm leading-7 text-fuchsia-300/85">
            Sound, motion, and public performance make anti-war rhetoric more
            immediate than a written claim alone.
          </p>
        </motion.div>
      </section>

      <section
        id="sources"
        className="relative z-10 border-t border-white/10 bg-white/[0.02] px-6 py-16 md:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.15 }}
            variants={fadeUp}
            className="max-w-3xl"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-fuchsia-300">
              Research base
            </p>

            <h2 className="mt-3 text-4xl font-bold md:text-5xl">
              Sources used in the argument
            </h2>

            <p className="mt-5 text-lg leading-8 text-neutral-300">
              Each source connects directly to the larger argument about war
              rhetoric, media power, and anti-war visibility.
            </p>
          </motion.div>

          <div className="mt-10 grid gap-7 md:grid-cols-2">
            {sourceCards.map((card, i) => (
              <motion.a
                key={card.title}
                href={card.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                whileHover={{ y: -7, scale: 1.02 }}
                className="block rounded-3xl border border-white/10 bg-neutral-900/90 p-6 shadow-xl shadow-black/20 backdrop-blur-sm transition hover:border-fuchsia-400/40 hover:shadow-fuchsia-900/20"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-fuchsia-300">
                  {card.type}
                </p>

                <h3 className="mt-3 text-2xl font-bold text-white">
                  {card.title}
                </h3>

                <p className="mt-4 text-base leading-8 text-neutral-300">
                  {card.note}
                </p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 px-6 py-8 text-center text-sm text-neutral-400">
        Built for English 102 • Multimodal Project
      </footer>
    </div>
  );
}
