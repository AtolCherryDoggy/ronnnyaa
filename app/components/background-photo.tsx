// The photo behind the whole site: the night sky seen through the dome.
import bgNightSky from "~/assets/bg-night-sky.webp";

export function BackgroundPhoto() {
  return (
    <div
      className="bg-photo"
      aria-hidden
      style={{ backgroundImage: `url(${bgNightSky})` }}
    />
  );
}
