/**
 * Public-domain photos from the NASA Image and Video Library (images.nasa.gov), keyed by the mission
 * name the tagger uses. NASA images are generally not copyrighted; credit is shown with each photo.
 * Images are linked from NASA's servers, not copied into this repo.
 */
export interface SpacecraftPhoto { mission: string; caption: string; nasaId: string; size: "medium" | "small"; credit: string }

const P = (mission: string, nasaId: string, caption: string, credit = "NASA", size: "medium" | "small" = "medium"): SpacecraftPhoto =>
  ({ mission, nasaId, caption, size, credit });

export const PHOTOS: SpacecraftPhoto[] = [
  P("Van Allen Probes", "KSC-2012-4367", "The twin Van Allen Probes before launch", "NASA/KSC"),
  P("Cassini-Huygens", "PIA03883", "Cassini arriving at Saturn (artist concept)", "NASA/JPL"),
  P("Magnetospheric Multiscale", "201408040001HQ", "The four MMS spacecraft stacked for testing", "NASA/Bill Ingalls"),
  P("Apollo", "as11-40-5903", "Buzz Aldrin on the Moon, Apollo 11", "NASA"),
  P("Juno", "PIA20702", "Juno approaching Jupiter (artist concept)", "NASA/JPL-Caltech", "small"),
  P("MAVEN", "PIA14761", "MAVEN at Mars (artist concept)", "NASA/GSFC"),
  P("Mars Reconnaissance Orbiter", "PIA04758", "Mars Reconnaissance Orbiter (artist concept)", "NASA/JPL"),
  P("Artemis", "KSC-20211022-PH-KLS01_0002", "Artemis I Orion stacked on the SLS rocket", "NASA/KSC"),
  P("Mars Science Laboratory / Curiosity", "PIA19808", "Curiosity's \"Buckskin\" selfie on Mars", "NASA/JPL-Caltech/MSSS"),
  P("Mars 2020 / Perseverance", "PIA24542", "Perseverance's selfie with the Ingenuity helicopter", "NASA/JPL-Caltech/MSSS"),
  P("International Space Station", "iss056e201248", "The International Space Station in orbit", "NASA"),
  P("New Horizons", "PIA21589", "New Horizons in flight (artist concept)", "NASA/JHUAPL/SwRI"),
  P("Hubble Space Telescope", "GSFC_20171208_Archive_e002151", "The Hubble Space Telescope", "NASA/GSFC"),
  P("Lunar Reconnaissance Orbiter", "PIA18163", "Lunar Reconnaissance Orbiter (artist concept)", "NASA/GSFC"),
  P("James Webb Space Telescope", "GSFC_20161102_2016-21507_012", "Webb's golden mirror revealed", "NASA/Chris Gunn"),
  P("OSIRIS-REx", "GSFC_20171208_Archive_e000397", "OSIRIS-REx in thermal vacuum testing", "NASA/GSFC"),
  P("Voyager", "PIA22915", "Voyager 2 and its instruments", "NASA/JPL-Caltech", "small"),
  P("InSight", "PIA22205", "InSight lander solar array test", "NASA/JPL-Caltech/Lockheed Martin"),
  P("Dawn", "KSC-07PD-0858", "Dawn being prepared for launch", "NASA/KSC"),
  P("Europa Clipper", "PIA26433", "Europa Clipper, NASA's largest planetary spacecraft (artist concept)", "NASA/JPL-Caltech"),
  P("DART", "KSC-20211002-PH-DNQ01_0011", "The DART spacecraft arriving for launch prep", "NASA/KSC"),
];

const BY_MISSION = new Map(PHOTOS.map((p) => [p.mission.toLowerCase(), p]));

export function photoFor(mission: string): SpacecraftPhoto | undefined { return BY_MISSION.get(mission.toLowerCase()) }
export function photoUrl(p: SpacecraftPhoto): string {
  const id = encodeURIComponent(p.nasaId);
  return `https://images-assets.nasa.gov/image/${id}/${id}~${p.size}.jpg`;
}
export function nasaPage(p: SpacecraftPhoto): string { return `https://images.nasa.gov/details/${encodeURIComponent(p.nasaId)}` }
