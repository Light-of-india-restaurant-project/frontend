import { CalendarDays, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { christmasMenuDates, christmasMenus } from "@/lib/christmasMenus";
import { useLanguage } from "@/lib/i18n";

const dutchCourses = { Starters: "Voorgerechten", Mains: "Hoofdgerechten", Sides: "Bijgerechten" };

export default function ChristmasMenu() {
  const { language } = useLanguage();
  const isDutch = language === "nl";
  const formatPrice = new Intl.NumberFormat(isDutch ? "nl-NL" : "en-IE", {
    style: "currency",
    currency: "EUR",
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="bg-[#201610] px-6 pb-10 pt-28 text-[#fff6e6] md:pb-14 md:pt-32">
          <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2 md:gap-16">
            <div>
              <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#f4cc78]">
                <CalendarDays size={18} aria-hidden="true" />
                {christmasMenuDates[language]}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl">
                {isDutch ? "Kerst bij Light of India" : "Christmas at Light of India"}
              </h1>
              <p className="mt-5 max-w-md font-serif text-lg">
                {isDutch
                  ? "Kies uit drie kerstmenu’s bij Light of India in Rotterdam."
                  : "Choose from three Christmas menus at Light of India in Rotterdam."}
              </p>
              <Link
                to="/?reservationType=christmas#reservation"
                className="mt-6 inline-flex min-h-11 items-center rounded-md bg-[#f4cc78] px-5 font-semibold text-[#201610] hover:bg-[#ffdc95]"
              >
                {isDutch ? "Reserveer een tafel" : "Reserve a table"}
              </Link>
              <p className="mt-3 text-sm">
                {isDutch ? "Staat je datum er niet bij? Bel " : "If your date is unavailable online, call "}
                <a href="tel:+31103072299" className="whitespace-nowrap text-[#f4cc78] underline underline-offset-4">
                  010 307 22 99
                </a>
                .
              </p>
            </div>
            <img
              src="/christmas-assets/greeting.jpeg"
              alt={isDutch ? "Kerstgroet van Light of India" : "Christmas greeting from Light of India"}
              width={1080}
              height={1096}
              className="mx-auto w-full max-w-sm rounded-lg border border-[#f4cc78]/40"
            />
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
          <h2 className="font-display text-3xl md:text-4xl">
            {isDutch ? "Kerstmenu’s" : "Christmas menus"}
          </h2>
          <p className="mb-6 mt-2 text-muted-foreground">
            {isDutch ? "Minimaal 2 gasten." : "Minimum 2 guests."}
          </p>
          <div className="grid items-start gap-5 md:grid-cols-3">
            {christmasMenus.map(({ number, price, courses }) => (
              <article key={number} className="rounded-lg border border-border bg-card p-5 shadow-sm">
                <h3 className="font-display text-2xl">
                  {isDutch ? "Kerstmenu" : "Christmas Menu"} {number}
                </h3>
                <p className="mb-4 mt-2 text-sm text-muted-foreground">
                  <span className="mr-1 text-xl font-semibold text-foreground">{formatPrice.format(price)}</span>
                  {isDutch ? "per persoon" : "per person"}
                </p>
                <details className="group border-t border-border">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-semibold [&::-webkit-details-marker]:hidden">
                    {isDutch ? "Bekijk gerechten" : "View dishes"}
                    <ChevronDown size={18} aria-hidden="true" className="group-open:rotate-180" />
                  </summary>
                  <div className="space-y-5 pb-4 pt-2">
                    {courses.map(({ course, dishes }) => (
                      <div key={course}>
                        <h4 className="mb-2 font-display text-lg text-primary">
                          {isDutch ? dutchCourses[course] : course}
                        </h4>
                        <ul className="space-y-3">
                          {dishes.map((dish) => (
                            <li key={dish.name}>
                              <p className="font-semibold">{dish.name}</p>
                              <p className="text-sm text-muted-foreground">{dish[language]}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <div>
                      <h4 className="mb-2 font-display text-lg text-primary">Dessert</h4>
                      <p className="text-sm text-muted-foreground">
                        {isDutch ? "Een speciaal Indiaas dessert." : "A special Indian dessert."}
                      </p>
                    </div>
                  </div>
                </details>
                <a
                  href={`/christmas-assets/menu-${number}.jpeg`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4 hover:no-underline"
                  aria-label={isDutch ? `Open originele poster voor kerstmenu ${number}` : `Open original poster for Christmas Menu ${number}`}
                >
                  {isDutch ? "Bekijk originele poster" : "View original poster"}
                </a>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
