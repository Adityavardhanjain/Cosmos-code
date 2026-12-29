/** Rich educational notes shown after the player completes a Mystery Jigsaw guess.
 * Keyed by NASA image ID from `PICTURES` in ./jigsaw.ts. */

export interface JigsawLearn {
  era: string;
  details: string;
  didYouKnow: string;
  highlights: [string, string, string];
}

export const JIGSAW_LEARN: Record<string, JigsawLearn> = {
  // Rockets
  "6901001": {
    era: "16 July 1969",
    details: "Standing 110.6 metres tall, the three-stage Saturn V was engineered to lift astronauts and a lunar lander all the way to Moon orbit. Its five F-1 first-stage engines generated 34.5 meganewtons of thrust, accelerating Apollo 11 past Mach 7 in under three minutes.",
    didYouKnow: "During its first 2.5 minutes of flight, Saturn V burned roughly 20 tonnes of kerosene and liquid oxygen every second.",
    highlights: ["Height: 110.6 m", "Crew: Armstrong, Aldrin, Collins", "13 flights, 0 failures"],
  },
  "8111969": {
    era: "12 April 1981",
    details: "Columbia (OV-102) inaugurated the Space Shuttle era as the first winged, reusable orbital spacecraft. Unlike capsules that splashed down at sea, the orbiter re-entered Earth's atmosphere as a hypersonic glider and landed on a runway.",
    didYouKnow: "STS-1 was the only U.S. human spacecraft to carry a crew on its very first orbital test flight without an uncrewed orbital dress rehearsal.",
    highlights: ["Flight: STS-1", "Orbit duration: 54.5 hours", "Reusable thermal tiles"],
  },
  "NHQ202005300044": {
    era: "30 May 2020",
    details: "SpaceX's Demo-2 mission launched astronauts Bob Behnken and Doug Hurley aboard Crew Dragon Endeavour atop a Falcon 9 rocket, restoring crewed orbital launches from U.S. soil for the first time since 2011.",
    didYouKnow: "Nine minutes after liftoff, the Falcon 9 first-stage booster touched down upright on an autonomous drone ship in the Atlantic Ocean.",
    highlights: ["Mission: Crew Demo-2", "Booster: Reusable Falcon 9", "Destination: ISS"],
  },
  "KSC-07PD-2590": {
    era: "27 September 2007",
    details: "The Delta II rocket was a workhorse of planetary science for three decades, launching Mars rovers, Kepler, and the Dawn mission. Dawn used gentle, ultra-efficient xenon ion thrusters to become the first spacecraft to orbit two distinct bodies beyond Earth.",
    didYouKnow: "Dawn's ion engines produced thrust about as gentle as the weight of a sheet of paper, yet running for years accelerated it by over 11 km/s.",
    highlights: ["Targets: Vesta & Ceres", "Propulsion: Xenon ion", "11-year mission"],
  },
  "NHQ202310110002": {
    era: "13 October 2023",
    details: "Falcon Heavy straps three Falcon 9 first-stage cores together (27 Merlin engines in total) to lift heavy payloads into deep space. Here it prepared to send NASA's Psyche orbiter on a 3.5-billion-kilometre journey to a unique metal-rich asteroid.",
    didYouKnow: "Asteroid 16 Psyche may be the exposed nickel-iron core of an early planetesimal, letting scientists study a planetary core up close for the first time.",
    highlights: ["Engines: 27 Merlin 1D", "Target: 16 Psyche", "Arrival: August 2029"],
  },
  "KSC-20211022-PH-KLS01_0002": {
    era: "October 2021",
    details: "Inside Kennedy Space Center's iconic Vehicle Assembly Building, engineers mated the Orion crew capsule onto the Space Launch System (SLS) for Artemis I—an uncrewed test flight that looped beyond the Moon to prove the system for future lunar crews.",
    didYouKnow: "During Artemis I, Orion travelled 432,210 km from Earth—farther than any spacecraft built for humans had ever flown.",
    highlights: ["Program: Artemis I", "Thrust: 39.1 MN", "Deep-space crew capsule"],
  },

  // Spacecraft & stations
  "PIA03883": {
    era: "2004–2017",
    details: "Cassini spent 13 years orbiting Saturn, revealing liquid methane seas on Titan, icy geysers erupting from a subsurface ocean on Enceladus, and intricate waves sculpted inside Saturn's rings by tiny shepherd moons.",
    didYouKnow: "At the end of its mission, Cassini dove 22 times through the narrow gap between Saturn and its rings before deliberately vaporising in Saturn's atmosphere to protect Enceladus and Titan from contamination.",
    highlights: ["Orbit: 13 years at Saturn", "Lander: ESA Huygens", "Partners: NASA, ESA, ASI"],
  },
  "PIA04758": {
    era: "2006–present",
    details: "The Mars Reconnaissance Orbiter circles Mars with HiRISE, the sharpest camera ever sent to another planet. It maps ancient river deltas, tracks active dust devils and avalanches, and relays gigabits of data home from surface rovers.",
    didYouKnow: "From 300 km above Mars, MRO's HiRISE camera can resolve features as small as a kitchen table—and has photographed rovers and parachutes on the surface.",
    highlights: ["Camera: HiRISE (0.3 m/px)", "Role: Mapper & data relay", "20+ years at Mars"],
  },
  "PIA18163": {
    era: "2009–present",
    details: "The Lunar Reconnaissance Orbiter has built the most detailed 3D topographic and temperature maps of the Moon ever made. Its instruments search permanently shadowed polar craters for frozen water ice that future Artemis astronauts could harvest.",
    didYouKnow: "LRO measured temperatures below −248 °C inside shadowed craters near the Moon's south pole—colder than the surface of Pluto.",
    highlights: ["Orbit: ~50 km above Moon", "Laser altimeter: LOLA", "Mapped Apollo landing sites"],
  },
  "iss056e201248": {
    era: "October 2018",
    details: "Assembled in orbit from modules built by five space agencies, the International Space Station is a football-field-sized microgravity laboratory orbiting 400 km above Earth at 28,000 km/h—completing 16 sunrises and sunsets every day.",
    didYouKnow: "Humans have lived and worked continuously aboard the ISS since November 2000, hosting thousands of experiments in medicine, materials, and Earth observation.",
    highlights: ["Altitude: ~400 km", "Speed: 7.66 km/s", "Length: 109 metres"],
  },
  "GSFC_20171208_Archive_e002151": {
    era: "May 2009",
    details: "Orbiting above Earth's blurring atmosphere since 1990, Hubble was uniquely designed to be serviced by spacewalking astronauts. Five Space Shuttle servicing missions replaced cameras, gyroscopes, and solar arrays, keeping Hubble at the frontier of astronomy for decades.",
    didYouKnow: "Hubble's observations of distant exploding stars helped prove that the expansion of the universe is accelerating—driven by mysterious dark energy.",
    highlights: ["Mirror: 2.4 metres", "Servicing mission: SM4", "Launched: April 1990"],
  },
  "sl4-143-4706": {
    era: "February 1974",
    details: "Built from the converted upper stage of a Saturn V rocket, Skylab hosted three crews in 1973–1974 who proved humans could live and work in orbit for months while operating a solar observatory that revolutionized our view of the Sun's corona.",
    didYouKnow: "During launch, Skylab lost its micrometeoroid shield and one solar wing; the first crew performed daring spacewalks to erect a gold thermal parasol and free the remaining solar panel.",
    highlights: ["Crews: 3 expeditions", "Longest stay: 84 days", "First U.S. space station"],
  },

  // Rovers & landers
  "PIA19808": {
    era: "2012–present",
    details: "Nuclear-powered and the size of a small SUV, Curiosity landed inside Mars's Gale Crater using a rocket-powered sky crane. Drilling into ancient mudstones, it proved that Mars once had freshwater lakes, organic carbon molecules, and chemical energy capable of supporting microbial life.",
    didYouKnow: "Curiosity's selfie is stitched from dozens of separate frames taken by its MAHLI hand-lens camera, carefully angled so the robotic arm is edited out of the mosaic.",
    highlights: ["Power: Plutonium RTG", "Location: Gale Crater", "Mass: 899 kg"],
  },
  "PIA24542": {
    era: "2021–present",
    details: "Perseverance explores Jezero Crater, an ancient river delta where water once flowed into a lake billions of years ago. It carries a suite of spectrometers to hunt for signs of ancient microbial life and seals rock cores in ultra-clean titanium tubes.",
    didYouKnow: "Perseverance's MOXIE experiment successfully converted Mars's thin carbon dioxide atmosphere into breathable oxygen—a key technology for future human missions.",
    highlights: ["Location: Jezero Crater", "Companion: Ingenuity", "First Martian microphones"],
  },
  "PIA01551": {
    era: "July 1997",
    details: "Weighing just 10.6 kg—about the size of a microwave oven—Sojourner rolled down a ramp from the Mars Pathfinder lander in 1997 and proved that wheeled robotic explorers could navigate rocky Martian terrain.",
    didYouKnow: "Sojourner was named after abolitionist and women's rights activist Sojourner Truth, chosen from a worldwide student essay contest.",
    highlights: ["Mass: 10.6 kg", "Speed: ~1 cm/second", "Designed for 7 days, ran 83"],
  },
  "PIA22205": {
    era: "2018–2022",
    details: "Unlike rovers, InSight was a stationary geophysical lander built to listen to Mars's interior. Its ultra-sensitive seismometer detected over 1,300 marsquakes, allowing scientists to measure the thickness of the Martian crust and the size of its liquid core.",
    didYouKnow: "InSight's seismometer was so sensitive it could detect ground vibrations smaller than the width of a hydrogen atom.",
    highlights: ["Instrument: SEIS seismometer", "Detected: 1,300+ marsquakes", "Location: Elysium Planitia"],
  },
  "PIA23882": {
    era: "2021–2024",
    details: "Flying on Mars is extraordinarily hard because the atmosphere is less than 1% as dense as Earth's. Ingenuity solved this with ultra-light carbon-fibre blades spinning at ~2,500 RPM, demonstrating powered, controlled aerodynamic flight on another world.",
    didYouKnow: "Ingenuity was planned as a 5-flight technology demo—it went on to complete 72 flights over nearly three years, scouting cliffs and craters ahead of Perseverance.",
    highlights: ["Mass: 1.8 kg", "Flights completed: 72", "Rotor speed: ~2,500 RPM"],
  },

  // Galaxies & nebulae
  "PIA15226": {
    era: "~29 million light-years away",
    details: "Seen nearly edge-on, the Sombrero Galaxy (M104) combines a bright central bulge of older stars with a striking, symmetrical lane of cool dust where new stars are born. At its core sits a supermassive black hole weighing roughly a billion times our Sun.",
    didYouKnow: "Nearly 2,000 globular star clusters swarm around the Sombrero Galaxy's halo—about ten times as many as orbit our own Milky Way.",
    highlights: ["Diameter: ~50,000 light-years", "Constellation: Virgo", "Catalog: Messier 104"],
  },
  "PIA10200": {
    era: "~23 million light-years away",
    details: "The Whirlpool Galaxy (M51) is a classic grand-design spiral galaxy whose graceful arms are sculpted by a gravitational tug-of-war with a smaller companion galaxy. Combining X-ray, UV, visible, and infrared telescopes reveals black holes, young hot stars, and warm dust all at once.",
    didYouKnow: "M51 was the very first galaxy in which astronomers recognized a spiral structure, sketched by Lord Rosse in 1845 using a giant telescope in Ireland.",
    highlights: ["Catalog: Messier 51", "Multi-wavelength composite", "Constellation: Canes Venatici"],
  },
  "GSFC_20171208_Archive_e000842": {
    era: "~6,500 light-years away",
    details: "Located inside the Eagle Nebula (M16), these towering trunks of interstellar gas and dust are stellar nurseries being sculpted by fierce ultraviolet light from nearby massive stars. Switching to near-infrared light lets telescopes peer straight through the dust to see newborn stars inside.",
    didYouKnow: "The tallest of the three pillars stretches roughly four to five light-years from base to tip—longer than the distance from our Sun to the nearest star system, Alpha Centauri.",
    highlights: ["Nebula: Eagle Nebula (M16)", "Span: ~5 light-years tall", "Active star nursery"],
  },
  "carina_nebula": {
    era: "~7,600 light-years away",
    details: "One of the James Webb Space Telescope's very first science images, this view of NGC 3324 in the Carina Nebula uses sensitive infrared cameras to uncover hundreds of previously hidden infant stars emerging from dense cosmic dust.",
    didYouKnow: "The tallest dusty 'peaks' in this image rise about 7 light-years high—sculpted by intense ultraviolet radiation and stellar winds from massive young stars just above the frame.",
    highlights: ["Telescope: JWST (NIRCam)", "Region: NGC 3324", "Infrared star-forming cliff"],
  },
  "PIA03606": {
    era: "~6,500 light-years away",
    details: "The Crab Nebula (M1) is the expanding debris cloud of a massive star that exploded as a supernova. At its heart spins a city-sized neutron star—a pulsar rotating 30 times every second, sweeping beams of radiation across space like a cosmic lighthouse.",
    didYouKnow: "Astronomers in China and across Asia recorded the original 'guest star' explosion in 1054 CE; it shone bright enough to be seen in broad daylight for 23 days.",
    highlights: ["Supernova observed: 1054 CE", "Core: 30 Hz pulsar", "Expanding at ~1,500 km/s"],
  },

  // Planets & the Sun
  "PIA21773": {
    era: "July 2017 flyby",
    details: "Jupiter's Great Red Spot is a colossal high-pressure anticyclone that has raged for centuries. Juno's microwave instruments discovered that the storm's roots plunge roughly 300–500 km deep into Jupiter's atmosphere—far deeper than any storm on Earth.",
    didYouKnow: "Even though the Great Red Spot has been slowly shrinking over the past century, it is still wide enough to swallow the entire Earth.",
    highlights: ["Width: ~16,000 km", "Winds: >430 km/h", "Orbiter: NASA Juno"],
  },
  "PIA00003": {
    era: "Viking era (1976–1980)",
    details: "Scarred across the middle of this Viking mosaic is Valles Marineris, a tectonic canyon system stretching over 4,000 km across Mars. The three dark circular features on the left are giant shield volcanoes of the Tharsis rise, standing taller than Mount Everest.",
    didYouKnow: "If placed on Earth, Valles Marineris would stretch all the way from New York to Los Angeles and plunge up to 7 km deep—four times deeper than the Grand Canyon.",
    highlights: ["Canyon length: ~4,000 km", "Mosaic: 102 Viking images", "Gravity: 38% of Earth's"],
  },
  "PIA00271": {
    era: "1990–1994",
    details: "Venus is permanently shrouded in thick sulfuric acid clouds, making optical surface photography from orbit impossible. NASA's Magellan spacecraft pierced the clouds with synthetic-aperture radar, mapping 98% of the planet's volcanic plains and highland continents.",
    didYouKnow: "A runaway greenhouse effect heats Venus's surface to ~465 °C—hot enough to melt lead—making it the hottest planet in our solar system even though Mercury is closer to the Sun.",
    highlights: ["Mapping: Radar (98% coverage)", "Surface temp: ~465 °C", "Rotates backwards"],
  },
  "ARC-1989-AC89-7001": {
    era: "August 1989",
    details: "Neptune is an ice giant composed mostly of water, ammonia, and methane ices above a rocky core. Methane gas absorbs red sunlight and reflects deep blue, while internal heat drives the fastest supersonic winds recorded anywhere in the solar system.",
    didYouKnow: "Neptune was the first planet found by mathematics rather than luck—astronomers predicted its location in 1846 from tiny gravitational tugs on Uranus's orbit.",
    highlights: ["Distance: ~4.5 billion km", "Winds: up to 2,100 km/h", "Year length: 165 Earth years"],
  },
  "PIA18033": {
    era: "2012",
    details: "Orbiting in a polar sun-synchronous path 824 km above Earth, the Suomi NPP weather and climate satellite observes the entire planet every day. Its VIIRS instrument tracks hurricanes, wildfire smoke, sea-surface temperatures, and polar ice extent.",
    didYouKnow: "Earth is the only known world with liquid surface water, active plate tectonics, and a protective magnetic field working together to sustain a global biosphere.",
    highlights: ["Satellite: Suomi NPP", "Altitude: 824 km", "Instrument: VIIRS"],
  },
  "GSFC_20171208_Archive_e001209": {
    era: "February 2014",
    details: "The Solar Dynamics Observatory watches the Sun continuously in extreme ultraviolet wavelengths invisible to human eyes. Solar flares occur when twisted magnetic field lines in the Sun's corona suddenly snap and reconnect, releasing the energy of millions of hydrogen bombs.",
    didYouKnow: "Light from a solar flare reaches Earth in just 8 minutes, while associated coronal mass ejections arrive 1–3 days later—sparking vivid auroras and testing satellites and power grids.",
    highlights: ["Event: X4.9 solar flare", "Observatory: NASA SDO", "Corona temp: >1 million °C"],
  },

  // Astronauts
  "as11-40-5903": {
    era: "20 July 1969",
    details: "Captured on Hasselblad 70 mm film at Tranquility Base, this portrait of Buzz Aldrin became one of the most recognizable photographs in human history. The Apollo 11 crew spent 21.5 hours on the Moon and returned 21.5 kg of lunar rocks that transformed planetary science.",
    didYouKnow: "Look closely at Aldrin's gold-coated visor: it reflects the Eagle lunar lander, the long lunar shadows, and Neil Armstrong standing right in front of him holding the chest-mounted camera.",
    highlights: ["Site: Sea of Tranquility", "Lunar samples: 21.5 kg", "Gravity: 1/6th of Earth's"],
  },
  "as15-88-11866": {
    era: "August 1971",
    details: "Apollo 15 was the first mission to carry the electric Lunar Roving Vehicle, letting astronauts David Scott and James Irwin explore Hadley Rille and the Apennine Mountains. They discovered the 'Genesis Rock', a 4-billion-year-old piece of the Moon's primordial crust.",
    didYouKnow: "During Apollo 15, David Scott famously dropped a hammer and a falcon feather together in the Moon's vacuum—both hit the lunar dust at the exact same instant, confirming Galileo's law of gravity.",
    highlights: ["Site: Hadley–Apennine", "First Lunar Rover drive", "Driven: 27.9 km on Moon"],
  },
  "iss075e0121412": {
    era: "2026",
    details: "The European-built Cupola is a seven-window observation dome mounted on the Earth-facing side of the ISS. Beyond giving astronauts a breathtaking panoramic view, it serves as a robotic workstation for guiding the Canadarm2 robotic arm during cargo captures and spacewalks.",
    didYouKnow: "Many of the sharpest astronaut photos of hurricanes, volcanic eruptions, auroras, and receding glaciers are taken straight through the Cupola's fused-silica glass windows.",
    highlights: ["Module: ESA Cupola", "Windows: 7 (4-pane glass)", "View: 16 orbits per day"],
  },
  "iss067e359828": {
    era: "2022",
    details: "Taken by an external camera looking back into the Cupola, this image shows ESA astronaut Samantha Cristoforetti watching Earth glide beneath the station. Each window has four layers of glass plus heavy exterior shutters that close to guard against tiny micrometeoroids.",
    didYouKnow: "During her 2022 Minerva mission, Samantha Cristoforetti became the first European woman to serve as Commander of the International Space Station.",
    highlights: ["Expedition: 67 / 68", "Agency: ESA", "Cupola diameter: ~3 m"],
  },
};
