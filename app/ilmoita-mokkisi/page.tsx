import Link from "next/link";
import {
  ArrowRight,
  BadgeEuro,
  CalendarDays,
  CheckCircle2,
  House,
  MessageSquare,
  Pencil,
  ShieldCheck,
  Users,
} from "lucide-react";

const benefits = [
  {
    icon: BadgeEuro,
    title: "Ilmoittaminen on ilmaista",
    text: "Mökin lisäämisestä tai ilmoituksen ylläpidosta ei peritä maksua.",
  },
  {
    icon: ShieldCheck,
    title: "Ei määräaikaa tai sitoutumista",
    text: "Ilmoitus ei sido sopimuskauteen. Voit piilottaa, muokata tai poistaa sen milloin tahansa.",
  },
  {
    icon: Users,
    title: "Tavoita mökkiä etsivät asiakkaat",
    text: "Mökkisi löytyy kaupungin, maakunnan, ajankohdan ja henkilömäärän perusteella.",
  },
  {
    icon: MessageSquare,
    title: "Yhteydenotot suoraan sinulle",
    text: "Asiakas lähettää viestin palvelun kautta ja sinä päätät, miten etenette.",
  },
  {
    icon: CalendarDays,
    title: "Hallinnoi vapaita aikoja",
    text: "Merkitse varatut päivät kalenteriin, jotta asiakas näkee ajantasaisen saatavuuden.",
  },
  {
    icon: Pencil,
    title: "Sinä hallitset ilmoitusta",
    text: "Päivität itse kuvat, hinnan, kuvauksen, yhteystiedot ja muut mökin tiedot.",
  },
];

export const metadata = {
  title: "Ilmoita mökkisi ilmaiseksi | Mökkipaikka.fi",
  description:
    "Lisää vuokrattava mökkisi Mökkipaikka.fi-palveluun ilmaiseksi ilman määräaikaa tai sitoutumista.",
};

export default function OwnerInfoPage() {
  return (
    <main>
      <section className="bg-[#f6f2e8]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-16 md:grid-cols-[1.1fr_.9fr] md:items-center md:py-24">
          <div>
            <p className="font-black uppercase tracking-widest text-forest">
              Mökin omistajalle
            </p>
            <h1 className="mt-4 text-4xl font-black leading-tight sm:text-6xl">
              Lisää mökkisi näkyville täysin ilmaiseksi
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-slate-700">
              Mökkipaikka auttaa mökin omistajia ja vuokraajia löytämään
              toisensa. Ilmoittaminen ei maksa mitään eikä sido sinua
              määräaikaan tai jatkuvaan sopimukseen.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/hallinta"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-6 py-4 font-black text-white"
              >
                Lisää mökki ilmaiseksi
                <ArrowRight size={19} />
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-xl border bg-white px-6 py-4 font-bold"
              >
                Tutustu mökkeihin
              </Link>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-7 shadow-xl sm:p-9">
            <House className="text-forest" size={44} />
            <h2 className="mt-5 text-2xl font-black">
              Mitä ilmoittaminen sisältää?
            </h2>
            <ul className="mt-6 space-y-4">
              {[
                "Oma mökki-ilmoitus kuvineen ja tietoineen",
                "Näkyvyys paikkakunta- ja maakuntahaussa",
                "Saatavuuskalenteri",
                "Asiakkaiden yhteydenotot omalle tilillesi",
                "Ilmoituksen muokkaus ja poistaminen itse",
                "Ei provisiota eikä julkaisumaksua",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle2
                    className="mt-0.5 shrink-0 text-forest"
                    size={21}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-black sm:text-4xl">
            Miksi mökki kannattaa ilmoittaa Mökkipaikassa?
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Palvelu on suunniteltu selkeäksi vaihtoehdoksi mökin omistajalle,
            joka haluaa hallita vuokrausta itse ja vastaanottaa yhteydenotot
            suoraan.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-2xl border bg-white p-6">
              <div className="inline-flex rounded-xl bg-[#f6f2e8] p-3 text-forest">
                <Icon size={25} />
              </div>
              <h3 className="mt-5 text-xl font-black">{title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-[900px] px-5 py-16 text-center">
          <h2 className="text-3xl font-black sm:text-4xl">
            Ilmoittaminen ei sido mihinkään
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-300">
            Päätät aina itse, milloin mökkisi on tarjolla. Voit päivittää
            saatavuutta, muokata ilmoitusta, piilottaa sen tai poistaa sen
            kokonaan omalta tililtäsi.
          </p>
          <Link
            href="/hallinta"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 font-black text-slate-950"
          >
            Luo maksuton ilmoitus
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}
