import { SkyPainting } from "./PaintedSky";

/** Fixed page backdrop: plain washed paper by day; at night the painted sky, dimmed so text stays calm to read. */
export function CosmicBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 hidden overflow-hidden dark:block">
      <SkyPainting className="opacity-[0.17]" />
    </div>
  );
}
