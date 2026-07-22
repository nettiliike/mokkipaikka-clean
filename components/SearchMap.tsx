"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { getPublishedCottages } from "@/lib/cottages";
import type { Cottage } from "@/lib/types";
import CottageCard from "./CottageCard";

const MapClient = dynamic(() => import("./MapClient"), { ssr: false });

function overlaps(
  ranges: Cottage["blockedRanges"],
  start: string,
  end: string
) {
  if (!start || !end) return false;
  return (ranges || []).some((range) => start < range.end && end > range.start);
}

function createdAtValue(value: unknown): number {
  if (!value) return 0;

  if (
    typeof value === "object" &&
    value !== null &&
    "toMillis" in value &&
    typeof (value as { toMillis?: unknown }).toMillis === "function"
  ) {
    return (value as { toMillis: () => number }).toMillis();
  }

  if (
    typeof value === "object" &&
    value !== null &&
    "seconds" in value &&
    typeof (value as { seconds?: unknown }).seconds === "number"
  ) {
    return (value as { seconds: number }).seconds * 1000;
  }

  const parsed = new Date(value as string | number | Date).getTime();
  return Number.isNaN(parsed) ? 0 : parsed;
}

export default function SearchMap() {
  const [all, setAll] = useState<Cottage[]>([]);
  const [city, setCity] = useState("");
  const [guests, setGuests] = useState(1);
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPublishedCottages()
      .then(setAll)
      .finally(() => setLoading(false));
  }, []);

  const searchIsActive = Boolean(city.trim() || start || end || guests > 1);

  const filteredItems = useMemo(
    () =>
      all.filter(
        (cottage) =>
          (!city.trim() ||
            `${cottage.city} ${cottage.area || ""}`
              .toLowerCase()
              .includes(city.trim().toLowerCase())) &&
          cottage.guests >= guests &&
          !overlaps(cottage.blockedRanges, start, end)
      ),
    [all, city, guests, start, end]
  );

  const newestItems = useMemo(
    () =>
      [...all]
        .sort(
          (a, b) =>
            createdAtValue(b.createdAt) - createdAtValue(a.createdAt)
        )
        .slice(0, 8),
    [all]
  );

  const listItems = searchIsActive ? filteredItems : newestItems;

  return (
    <>
      <section
        className="relative min-h-[560px] bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(90deg,rgba(248,246,240,.98),rgba(248,246,240,.55),rgba(0,0,0,.05)),url('/hero.jpg')",
        }}
      >
        <div className="mx-auto max-w-[1500px] px-5 py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="font-black uppercase tracking-widest text-forest">
              Suoraan mökin omistajalta
            </p>
            <h1 className="mt-4 text-4xl font-black leading-none sm:text-5xl md:text-7xl">
              Löydä täydellinen mökkipaikka
            </h1>
            <p className="mt-6 text-lg sm:text-xl">
              Etsi vapaita mökkejä ja ota yhteyttä omistajaan suoraan.
            </p>
          </div>

          <div className="mt-10 grid gap-3 rounded-2xl bg-white p-4 shadow-2xl md:mt-12 md:grid-cols-5">
            <label className="block">
              <span className="mb-1 block text-xs font-bold text-slate-600">
                Alue tai kaupunki
              </span>
              <input
                className="w-full rounded-xl border p-4"
                placeholder="Esim. Hankasalmi tai Keski-Suomi"
                value={city}
                onChange={(event) => setCity(event.target.value)}
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-xs font-bold text-slate-600">
                Saapuminen
              </span>
              <input
                type="date"
                aria-label="Saapumispäivä"
                className="w-full rounded-xl border p-4"
                value={start}
                onChange={(event) => setStart(event.target.value)}
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-xs font-bold text-slate-600">
                Lähtö
              </span>
              <input
                type="date"
                aria-label="Lähtöpäivä"
                className="w-full rounded-xl border p-4"
                value={end}
                min={start || undefined}
                onChange={(event) => setEnd(event.target.value)}
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-xs font-bold text-slate-600">
                Henkilömäärä
              </span>
              <select
                aria-label="Henkilömäärä"
                className="w-full rounded-xl border bg-white p-4"
                value={guests}
                onChange={(event) => setGuests(Number(event.target.value))}
              >
                {Array.from({ length: 12 }, (_, index) => index + 1).map(
                  (amount) => (
                    <option key={amount} value={amount}>
                      {amount === 1 ? "1 henkilö" : `${amount} henkilöä`}
                    </option>
                  )
                )}
              </select>
            </label>

            <button
              type="button"
              className="mt-auto rounded-xl bg-forest p-4 font-black text-white"
            >
              Hae mökkejä
            </button>
          </div>
        </div>
      </section>

      <section className="border-y bg-[#faf8f3]">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-wider text-forest">
              Mökin omistajalle
            </p>
            <h2 className="mt-1 text-xl font-black sm:text-2xl">
              Ilmoita mökkisi ilmaiseksi
            </h2>
            <p className="mt-1 text-slate-600">
              Ei ilmoitusmaksua, provisiota tai määräaikaista sitoutumista.
            </p>
          </div>

          <Link
            href="/ilmoita-mokkisi"
            className="inline-flex shrink-0 items-center gap-2 font-black text-forest hover:underline"
          >
            Lue miksi kannattaa ilmoittaa
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1500px] gap-6 px-5 py-10 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <div className="mb-5 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-black">
                {searchIsActive ? "Hakutulokset" : "Uusimmat mökit"}
              </h2>
              <p className="text-slate-600">
                {listItems.length} {listItems.length === 1 ? "kohde" : "kohdetta"}
                {!searchIsActive && all.length > 8
                  ? " – näytetään 8 viimeksi lisättyä"
                  : ""}
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {loading ? (
              <p>Ladataan...</p>
            ) : listItems.length ? (
              listItems.map((cottage) => (
                <CottageCard key={cottage.id} cottage={cottage} />
              ))
            ) : (
              <p>Hakuehdoilla ei löytynyt mökkejä.</p>
            )}
          </div>
        </div>

        <div className="h-[65vh] min-h-[480px] overflow-hidden rounded-2xl border lg:sticky lg:top-24 lg:h-[calc(100vh-120px)] lg:min-h-[600px]">
          <MapClient items={all} />
        </div>
      </section>
    </>
  );
}
