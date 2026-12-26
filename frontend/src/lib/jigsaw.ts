import { photoUrl, type SpacecraftPhoto } from "./spacecraftPhotos";

/* ---------- the pictures ----------
   All from the NASA Image and Video Library, linked from NASA's servers. Subjects and origins were
   checked against NASA's own description of each picture. */

export const JIGSAW_TOPICS = [
  { id: "rockets", name: "Rockets", blurb: "Launch pads, fire and smoke" },
  { id: "spacecraft", name: "Spacecraft & stations", blurb: "Orbiters, telescopes, homes in orbit" },
  { id: "rovers", name: "Rovers & landers", blurb: "Machines that touched another world" },
  { id: "galaxies", name: "Galaxies & nebulae", blurb: "Far beyond our solar system" },
  { id: "planets", name: "Planets & the Sun", blurb: "Our own neighbourhood" },
  { id: "astronauts", name: "Astronauts", blurb: "People at work in space" },
] as const;
export type JigsawTopic = (typeof JIGSAW_TOPICS)[number]["id"];
export const isTopic = (s: string | null): s is JigsawTopic => JIGSAW_TOPICS.some((t) => t.id === s);

export interface JigsawPicture extends Pick<SpacecraftPhoto, "nasaId" | "credit"> {
  topic: JigsawTopic;
  /** What it shows, where it came from, and three places it did not come from. */
  what: string; from: string; notFrom: [string, string, string];
  fact: string;
  size: "medium" | "small" | "orig";
  /** Crop: zoom ≥ 1, and which part to keep (0 = left/top, 1 = right/bottom). */
  zoom?: number; fx?: number; fy?: number;
}

const PAINTED = "An artist's painting, not a photo";
const pic = (topic: JigsawTopic, nasaId: string, credit: string, what: string, from: string, notFrom: [string, string, string], fact: string,
  crop: Partial<Pick<JigsawPicture, "size" | "zoom" | "fx" | "fy">> = {}): JigsawPicture =>
  ({ topic, nasaId, credit, what, from, notFrom, fact, size: "medium", ...crop });

export const PICTURES: JigsawPicture[] = [
  pic("rockets", "6901001", "NASA/MSFC", "Saturn V", "The Apollo 11 launch, 1969", ["The first Space Shuttle launch, 1981", "The Dawn launch, 2007", "The Artemis I launch, 2022"],
    "This Saturn V lifted off from Launch Complex 39A on 16 July 1969, carrying the first crew to land on the Moon."),
  pic("rockets", "8111969", "NASA/MSFC", "Space Shuttle Columbia", "The first Space Shuttle launch, 1981", ["The Apollo 11 launch, 1969", "The Crew Dragon Demo-2 launch, 2020", "The Dawn launch, 2007"],
    "STS-1 launched on 12 April 1981 with John Young and Robert Crippen on board."),
  pic("rockets", "NHQ202005300044", "NASA", "Falcon 9 with Crew Dragon", "The Demo-2 launch, 2020", ["The Apollo 11 launch, 1969", "The first Space Shuttle launch, 1981", "The Dawn launch, 2007"],
    "Demo-2 was the first time a Crew Dragon carried astronauts to the International Space Station."),
  pic("rockets", "KSC-07PD-2590", "NASA/KSC", "Delta II", "The Dawn launch, 2007", ["The Apollo 11 launch, 1969", "The Demo-2 launch, 2020", "The first Space Shuttle launch, 1981"],
    "This Delta II sent the Dawn spacecraft on its way to the asteroid Vesta and the dwarf planet Ceres."),
  pic("rockets", "NHQ202310110002", "NASA", "Falcon Heavy", "The launch pad, before the Psyche mission, 2023", ["The launch pad, before Apollo 11, 1969", "The launch pad, before Artemis I, 2022", "The launch pad, before Dawn, 2007"],
    "The Psyche spacecraft on top was bound for a metal-rich asteroid of the same name.", { zoom: 1.7, fx: 0.72, fy: 0.45 }),
  pic("rockets", "KSC-20211022-PH-KLS01_0002", "NASA/KSC", "Space Launch System (SLS) with Orion", "Indoors, being stacked for Artemis I, 2021", ["Indoors, being stacked for Apollo 11, 1969", "On the pad, before the Psyche mission, 2023", "On the pad, before the Demo-2 launch, 2020"],
    "Here the Orion spacecraft has just been placed on top of the rocket for Artemis I."),

  pic("spacecraft", "PIA03883", "NASA/JPL", "Cassini at Saturn", PAINTED, ["Taken by Voyager 2", "Taken by the Hubble Space Telescope", "Taken by the James Webb Space Telescope"],
    "Nobody was there to photograph it: this shows Cassini arriving at Saturn, as imagined by an artist."),
  pic("spacecraft", "PIA04758", "NASA/JPL", "Mars Reconnaissance Orbiter", PAINTED, ["Taken by the Curiosity rover", "Taken by a Viking orbiter", "Taken by the Hubble Space Telescope"],
    "An artist's view of the orbiter above Mars."),
  pic("spacecraft", "PIA18163", "NASA/GSFC", "Lunar Reconnaissance Orbiter", PAINTED, ["Taken by the Apollo 11 crew", "Taken by the Hubble Space Telescope", "Taken from the International Space Station"],
    "An artist's view of the orbiter above the Moon, with Earth in the distance."),
  pic("spacecraft", "iss056e201248", "NASA/Roscosmos", "International Space Station", "Taken from a departing Soyuz", ["Taken from a Space Shuttle", "Taken from a telescope on the ground", PAINTED],
    "The Expedition 56 crew flew around the station in October 2018 to take pictures before going home."),
  pic("spacecraft", "GSFC_20171208_Archive_e002151", "NASA/GSFC", "Hubble Space Telescope", "Taken by a Space Shuttle crew member", ["Taken from the International Space Station", "Taken by the James Webb Space Telescope", PAINTED],
    "Shuttle Atlantis had just caught Hubble with its robotic arm, in May 2009, to repair and upgrade it."),
  pic("spacecraft", "sl4-143-4706", "NASA/JSC", "Skylab", "Taken by its last crew as they left, 1974", ["Taken by a Space Shuttle crew, 1995", "Taken from the International Space Station, 2005", PAINTED],
    "Skylab was the first American space station. The Skylab 4 crew took this on their final fly-around.", { zoom: 1.35, fy: 0.75 }),

  pic("rovers", "PIA19808", "NASA/JPL-Caltech/MSSS", "Curiosity", "A selfie, taken on Mars", ["A test site on Earth", "Taken by an astronaut", PAINTED],
    "Curiosity's robotic arm holds the camera, so the arm is mostly missing from the picture."),
  pic("rovers", "PIA24542", "NASA/JPL-Caltech/MSSS", "Perseverance", "A selfie, taken on Mars", ["A test site on Earth", "Taken by an astronaut", PAINTED],
    "The Ingenuity helicopter stands in the distance behind the rover."),
  pic("rovers", "PIA01551", "NASA/JPL", "Sojourner", "Taken on Mars by its lander, Pathfinder", ["Taken by the Curiosity rover", "Taken on the Moon by Apollo astronauts", PAINTED],
    "Sojourner was the first rover to drive on Mars, in 1997.", { size: "orig" }),
  pic("rovers", "PIA22205", "NASA/JPL-Caltech/Lockheed Martin", "InSight", "A clean room on Earth", ["The surface of Mars", "The surface of the Moon", "On board the International Space Station"],
    "Engineers were testing InSight's solar arrays before it left for Mars."),
  pic("rovers", "PIA23882", "NASA/JPL-Caltech", "Ingenuity helicopter", "Photographed on Earth, before launch", ["Taken on Mars by Curiosity", "Taken on Mars by Pathfinder", "Taken in orbit around Mars"],
    "Ingenuity later made the first powered, controlled flight on another planet."),

  pic("galaxies", "PIA15226", "NASA/STScI/AURA", "Sombrero Galaxy (M104)", "The Hubble Space Telescope", ["The James Webb Space Telescope", "Voyager 2", "The Juno spacecraft"],
    "The Sombrero lies at the southern edge of the Virgo cluster of galaxies."),
  pic("galaxies", "PIA10200", "NASA/CXC/JPL-Caltech/ESA/STScI/AURA/Univ. of Ariz.", "Whirlpool Galaxy (M51)", "Several space telescopes combined", ["The James Webb Space Telescope alone", "One telescope on the ground", "The Voyager 1 camera"],
    "It mixes X-ray, ultraviolet, visible and infrared light from different NASA observatories."),
  pic("galaxies", "GSFC_20171208_Archive_e000842", "NASA/ESA/GSFC", "Pillars of Creation", "The Hubble Space Telescope", ["The James Webb Space Telescope", "The Cassini spacecraft", "The Solar Dynamics Observatory"],
    "This is Hubble's near-infrared view, which sees through much of the gas to the stars behind."),
  pic("galaxies", "carina_nebula", "NASA/ESA/CSA/STScI", "Cosmic Cliffs in the Carina Nebula", "The James Webb Space Telescope", ["The Hubble Space Telescope", "The New Horizons spacecraft", "The Solar Dynamics Observatory"],
    "The \"cliffs\" are the edge of a giant cavity in a star-forming region about 7,600 light-years away."),
  pic("galaxies", "PIA03606", "NASA/ESA/JPL/Arizona State Univ.", "Crab Nebula", "The Hubble Space Telescope", ["The James Webb Space Telescope", "Voyager 2", "The Magellan spacecraft"],
    "It was assembled from 24 separate Hubble exposures."),

  pic("planets", "PIA21773", "NASA/JPL-Caltech/SwRI/MSSS/Gerald Eichstädt", "Jupiter's Great Red Spot", "The Juno spacecraft", ["The Magellan spacecraft", "The Viking orbiters", "The MESSENGER spacecraft"],
    "Citizen scientist Gerald Eichstädt made it from Juno's July 2017 flyby data, with the colours enhanced."),
  pic("planets", "PIA00003", "NASA/JPL/USGS", "Mars", "The Viking orbiters", ["The Voyager 2 spacecraft", "The Magellan spacecraft", "The Cassini spacecraft"],
    "It is a mosaic of 102 pictures, with the Valles Marineris canyons across the middle.", { zoom: 1.2 }),
  pic("planets", "PIA00271", "NASA/JPL", "Venus", "The Magellan spacecraft", ["The Juno spacecraft", "The Viking orbiters", "The New Horizons spacecraft"],
    "Thick clouds hide Venus, so this surface view is a computer-made globe based on Magellan's radar."),
  pic("planets", "ARC-1989-AC89-7001", "NASA/JPL/ARC", "Neptune", "The Voyager 2 spacecraft", ["The Juno spacecraft", "The Cassini spacecraft", "The Magellan spacecraft"],
    "Voyager 2 took it in August 1989. It is still the only spacecraft to have visited Neptune.", { zoom: 1.45, fx: 0.52 }),
  pic("planets", "PIA18033", "NASA", "Earth", "The Suomi NPP satellite", ["The Apollo 11 crew", "The Voyager 1 spacecraft", "The Hubble Space Telescope"],
    "This \"Blue Marble\" was put together from pictures taken over four orbits."),
  pic("planets", "GSFC_20171208_Archive_e001209", "NASA/SDO", "The Sun, with a solar flare", "The Solar Dynamics Observatory", ["The James Webb Space Telescope", "The Voyager 2 spacecraft", "The Juno spacecraft"],
    "The bright burst on the left edge is a powerful X-class flare from February 2014."),

  pic("astronauts", "as11-40-5903", "NASA", "Buzz Aldrin on the Moon", "Apollo 11, 1969", ["Apollo 15, 1971", "Apollo 17, 1972", "Skylab 4, 1974"],
    "Neil Armstrong took the picture. You can find him reflected in the visor.", { fy: 0.1 }),
  pic("astronauts", "as15-88-11866", "NASA/JSC", "James Irwin saluting on the Moon", "Apollo 15, 1971", ["Apollo 11, 1969", "Apollo 17, 1972", "Apollo 12, 1969"],
    "Behind the flag are the lunar module Falcon and the Moon car."),
  pic("astronauts", "iss075e0121412", "ESA/NASA", "Sophie Adenot looking down at Earth", "The International Space Station, 2026", ["Skylab, 1974", "A Space Shuttle, 1995", "The Orion spacecraft, 2026"],
    "The big windows belong to the cupola, the station's \"window to the world\"."),
  pic("astronauts", "iss067e359828", "NASA/ESA", "Samantha Cristoforetti at the cupola window", "Outside the International Space Station, 2022", ["Outside Skylab, 1974", "Outside a Space Shuttle, 1995", "Outside an Apollo spacecraft, 1971"],
    "The camera looks in from outside. Crews use these seven windows to watch arriving spaceships."),
];

export const jigsawUrl = (p: JigsawPicture) =>
  p.size === "orig" ? `https://images-assets.nasa.gov/image/${p.nasaId}/${p.nasaId}~orig.jpg` : photoUrl({ mission: "", caption: "", ...p, size: p.size });

/* ---------- the cut ---------- */

export const BOARD = { w: 1200, h: 900 };
/** Pieces across and down, in the board's 4:3 shape. */
export const CUTS = [
  { pieces: 12, cols: 4, rows: 3, label: "Quick" },
  { pieces: 24, cols: 6, rows: 4, label: "Relaxed" },
  { pieces: 48, cols: 8, rows: 6, label: "Tricky" },
  { pieces: 88, cols: 11, rows: 8, label: "Expert" },
] as const;
export type Cut = (typeof CUTS)[number];

type Pt = [number, number];
// One side with a knob, as cubic curves: distance along the side, height of the knob.
const KNOB: Pt[] = [[0, 0], [0.12, 0], [0.24, 0], [0.36, 0], [0.42, 0], [0.42, 0.05], [0.39, 0.1], [0.33, 0.19], [0.42, 0.24], [0.5, 0.24],
  [0.58, 0.24], [0.67, 0.19], [0.61, 0.1], [0.58, 0.05], [0.58, 0], [0.64, 0], [0.76, 0], [0.88, 0], [1, 0]];

/** Interlocking outlines, one per piece (row by row), in board coordinates. */
export function cutPieces({ cols, rows }: Pick<Cut, "cols" | "rows">): string[] {
  const w = BOARD.w / cols, h = BOARD.h / rows, k = Math.min(w, h);
  const side = (a: Pt, b: Pt, flat: boolean): Pt[] => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const ux = (b[0] - a[0]) / len, uy = (b[1] - a[1]) / len;
    const height = flat ? 0 : (Math.random() < 0.5 ? -1 : 1) * k;
    const shift = (Math.random() - 0.5) * 0.12; // so no two knobs sit in quite the same place
    return KNOB.map(([t, n], i) => {
      const along = (t + (flat || i < 3 || i > 15 ? 0 : shift)) * len;
      return [a[0] + ux * along - uy * n * height, a[1] + uy * along + ux * n * height];
    });
  };
  const across = Array.from({ length: rows + 1 }, (_, r) => Array.from({ length: cols }, (_, c) => side([c * w, r * h], [(c + 1) * w, r * h], r === 0 || r === rows)));
  const down = Array.from({ length: rows }, (_, r) => Array.from({ length: cols + 1 }, (_, c) => side([c * w, r * h], [c * w, (r + 1) * h], c === 0 || c === cols)));
  const n = (p: Pt) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  const curves = (pts: Pt[]) => { let d = ""; for (let i = 1; i < pts.length; i += 3) d += `C${n(pts[i])} ${n(pts[i + 1])} ${n(pts[i + 2])}`; return d; };
  return Array.from({ length: rows * cols }, (_, i) => {
    const r = Math.floor(i / cols), c = i % cols;
    const top = across[r][c];
    return `M${n(top[0])}${curves(top)}${curves(down[r][c + 1])}${curves([...across[r + 1][c]].reverse())}${curves([...down[r][c]].reverse())}Z`;
  });
}

/** Where to draw a picture so it fills the board. */
export function coverRect(p: JigsawPicture, naturalW: number, naturalH: number) {
  const s = Math.max(BOARD.w / naturalW, BOARD.h / naturalH) * (p.zoom ?? 1);
  const width = naturalW * s, height = naturalH * s;
  return { x: (BOARD.w - width) * (p.fx ?? 0.5), y: (BOARD.h - height) * (p.fy ?? 0.5), width, height };
}

export function shuffled<T>(xs: readonly T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
