import { useState } from "react";
import { nasaPage, photoUrl, type SpacecraftPhoto } from "../../lib/spacecraftPhotos";

/** A NASA photo with its credit. Hides itself if the image can't load. */
export function SpacecraftImage({ photo, className = "", showCaption = true }: { photo: SpacecraftPhoto; className?: string; showCaption?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <figure className={`overflow-hidden rounded-2xl bg-navy-900/5 ${className}`}>
      <img src={photoUrl(photo)} alt={photo.caption} loading="lazy" referrerPolicy="no-referrer"
        onError={() => setFailed(true)} className="h-full w-full object-cover" />
      {showCaption && (
        <figcaption className="px-3 py-2 text-xs text-navy-500">
          {photo.caption} · <a href={nasaPage(photo)} target="_blank" rel="noreferrer" className="underline hover:text-violet-600">Credit: {photo.credit}</a>
        </figcaption>
      )}
    </figure>
  );
}
