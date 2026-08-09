import type { Metadata } from "next";

const LATITUDE = 48.964824;
const LONGITUDE = 20.090021;
const ADDRESS = "Liptovská Teplička, 059 40";
const GOOGLE_MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${LATITUDE},${LONGITUDE}`;

export const metadata: Metadata = {
  title: "Lokalita",
  description: `Mapa lokality: ${ADDRESS}`,
};

export default function LokalitaPage() {
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center gap-6 py-16 px-6 bg-white dark:bg-black">
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
            Lokalita
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">{ADDRESS}</p>
        </div>

        <div className="w-full overflow-hidden rounded-2xl border border-black/[.08] dark:border-white/[.145]">
          <iframe
            title="Mapa lokality"
            src={`https://www.google.com/maps?q=${LATITUDE},${LONGITUDE}&z=15&output=embed`}
            width="100%"
            height="450"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <a
          href={GOOGLE_MAPS_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-base font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
        >
          Otvoriť v Google Maps
        </a>
      </main>
    </div>
  );
}
