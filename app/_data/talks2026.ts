/* The NIDC 2026 talks on YouTube, in the order of the "NIDC 2026" playlist on the
   NIDevConf channel, with the opening session first and the closing session last.
   Titles and speakers come from the agenda (sessions.json), not the video titles,
   which YouTube cuts short. To add a video: its id is the v= part of its watch URL. */

export const TALKS_2026_PLAYLIST = "PLbpzUT2DAxoY";

export type Talk = {
  /** the YouTube video id */
  videoId: string;
  title: string;
  speaker: string;
  /** as YouTube shows it, e.g. "29:53" */
  duration: string;
};

export const TALKS_2026: Talk[] = [
  { videoId: "1vXxPxDY61U", title: "The Opening Session", speaker: "The NIDC team", duration: "12:34" },
  { videoId: "N1vlHwZQKYw", title: "From Zero to Container: A Java Quarkus Deep Dive", speaker: "Jason Bell", duration: "29:53" },
  { videoId: "Uz07KV_we_k", title: "Decoding Irish Trad", speaker: "Sean McGurk", duration: "31:13" },
  { videoId: "z3Vs2h7t8GI", title: "Follow the Twenty Quid: The AI Bill That Doesn't Add Up", speaker: "Yuan Zhang", duration: "24:18" },
  { videoId: "UFXHp55WG-I", title: "You Are Not Netflix", speaker: "Lauren Taylor", duration: "28:51" },
  { videoId: "KQcjN_y53Z0", title: "So, Why Do We Need Quantum Computers?", speaker: "Jane Moore", duration: "31:59" },
  { videoId: "TyVQeRq-1PU", title: "Observing your Observability", speaker: "Curtis Tarr", duration: "29:46" },
  { videoId: "I3pRvTlUCio", title: "Chasing the Tail", speaker: "Charlie Molloy", duration: "30:19" },
  { videoId: "BohMtgk_x5w", title: "From Idea to Internal Tool in 31 Minutes: What AI-Accelerated Prototyping Taught Me", speaker: "Adam McGrogan", duration: "27:14" },
  { videoId: "CKaofTRF3gI", title: "Erased From the Commit Log: Forty Years of Queer Computing, and the Systems We're Building Next", speaker: "Adam D'Arcy", duration: "22:30" },
  { videoId: "o80NWvRjQBI", title: "Two Radios and a Terminal: Building a LoRa Command Line", speaker: "Chris Laughlin", duration: "23:41" },
  { videoId: "5jNXtDQCb_g", title: "Making the Smart Dumb Thing Smart", speaker: "Andrew Fletcher", duration: "26:39" },
  { videoId: "FJYowY5F_iY", title: "One Architecture, Any Silo: Proving Patterns Without Naming Victims", speaker: "Megan D'Arcy", duration: "24:25" },
  { videoId: "KYfU5RXuxLY", title: "Is this the CVE-nd? Inside the Vulnerability Data Crisis", speaker: "Samuel Dynes", duration: "28:51" },
  { videoId: "rbJyAtE_pVU", title: "How to Be a Good Citizen Contributor to Open Source in the Age of Regulation", speaker: "Roman Zhukov", duration: "35:15" },
  { videoId: "p4TxjPeFygk", title: "Terminal Panic: Building A Physical Console-Horror Experience, Because I Can", speaker: "Neil McCallion", duration: "30:00" },
  { videoId: "5d4Gl6OOUy8", title: "The Perimeter Strikes Back: Defending Against the AI Attacker", speaker: "David Edwards", duration: "28:05" },
  { videoId: "6abr1h6o9j8", title: "Shipping Quick, Failing Fast", speaker: "Iz Wright", duration: "30:39" },
  { videoId: "wgtI_AD_zzM", title: "Deprecated: The role was redundant. Not me.", speaker: "Andrew Paul", duration: "31:41" },
  { videoId: "6RpG6w6c3-g", title: "Developing the Next Generation of Tech Talent in an AI World", speaker: "Lee Service & Anna McCormick", duration: "30:09" },
  { videoId: "FS-QYVKI0nY", title: "We Sped Up Apache Commons' CI Pipeline 3x With an Algorithm From 1969", speaker: "Marjia Siddik & Samson Oloruntola", duration: "28:28" },
  { videoId: "yx7bg2JFcTk", title: "Debugging Feelings: a neurodiverse engineer learns how emotions and culture are made", speaker: "Cormac O'Donnell", duration: "33:36" },
  { videoId: "lhq2iD5gJdk", title: "The 'Enlightenment' of LLMs and How to Exploit Them", speaker: "Corey Duffy", duration: "13:12" },
  { videoId: "CC7OTPu1vK0", title: "The Shortcut Tax: What AI Is Costing Your Career Growth", speaker: "Destiny Amba", duration: "8:04" },
  { videoId: "M4EW465ivOw", title: "Agentic AI lessons from my smart home", speaker: "Rory Gallagher", duration: "9:50" },
  { videoId: "kGRQMN1riDI", title: "Product Market Fit isn't a moment: Designing the systems that get you there", speaker: "Nelson Okpalachukwu", duration: "20:55" },
  { videoId: "Y-OkHI2E4s4", title: "The Weird Creature You Have to Keep Alive Is You: Building a Self-Care Tracker with AWS and an ESP32", speaker: "Hephzibah Wilson", duration: "10:29" },
  { videoId: "DvqoI3abslQ", title: "In Good Taste: How To Build Success Not Slop", speaker: "Louise Laughlin", duration: "14:42" },
  { videoId: "NXMLqg0RHjs", title: "Less Engine, More Game: Building a Game Engine Inside a Game Engine", speaker: "Paul Barrett", duration: "11:41" },
  { videoId: "xerNY7dlrM0", title: "When Your Software Starts Looking Like Your Org Chart", speaker: "Shreya Sahu", duration: "25:22" },
  { videoId: "NeihBIjqoC0", title: "Cyberdecks: From scifi to reality", speaker: "Dervla O'Brien", duration: "10:17" },
  { videoId: "Y3t-hg_kFtU", title: "Getting Shit Done in Two Worlds", speaker: "Stephen McCullough", duration: "27:46" },
  { videoId: "p7XePy_MQlY", title: "This code is a crime scene!", speaker: "Nick Cousins", duration: "34:44" },
  { videoId: "LxnTM2Neq9k", title: "Ranking Every Trainer in Pokemon Red", speaker: "Nathan Sullivan", duration: "34:08" },
  { videoId: "9haMFsrdlUw", title: "All the data in the world", speaker: "Pablo Brasero Moreno", duration: "21:46" },
  { videoId: "bx2d5JxW8Gc", title: "Taste in the Age of AI: Designing When Everyone Can Create", speaker: "Rachael Aluko", duration: "24:46" },
  { videoId: "5nUqjVqkiYY", title: "Don't Let the Bots Win: Taming Web Traffic Without Hurting Real Users", speaker: "Eve Brennan", duration: "25:06" },
  { videoId: "cjiqE4QembM", title: "Local AI at the End of the Tunnel", speaker: "Mike Irving", duration: "30:31" },
  { videoId: "jICIfzyKNdM", title: "Chaining the Unchainable: Finding and Exploiting Logic Flaws in Modern Web Architectures", speaker: "Raj Dhruv", duration: "24:24" },
  { videoId: "SIwVnRTPWGg", title: "The Closing Session & Prize Giving", speaker: "The NIDC team", duration: "28:11" },
];
