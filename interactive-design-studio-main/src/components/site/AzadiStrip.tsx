import azadiMahotsav from "@/assets/Azadi-ka-Amrit-Mahotsav.jpg";

const toAssetSrc = (asset: string | { src: string }) =>
  typeof asset === "string" ? asset : asset.src;

export function AzadiStrip() {
  return (
    <section className="bg-secondary/60 border-y border-border">
      <div className="w-full bg-white/60">
        <img
          src={toAssetSrc(azadiMahotsav)}
          alt="Azadi Ka Amrit Mahotsav"
          className="w-full h-auto max-h-28 object-contain sm:max-h-32 md:max-h-36"
        />
      </div>
    </section>
  );
}
