import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { christmasMenuDates, christmasMenuPath } from "@/lib/christmasMenus";
import { useLanguage } from "@/lib/i18n";

export default function ChristmasMenuPromo({ card = false }: { card?: boolean }) {
  const { language } = useLanguage();
  const isDutch = language === "nl";

  return (
    <aside className={card ? "rounded-lg border border-secondary/40 bg-card p-6 sm:p-8" : "border-y border-secondary/30 bg-card px-6 py-5"}>
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl">
            {isDutch ? "Kerst bij Light of India" : "Christmas at Light of India"}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {christmasMenuDates[language]}
          </p>
        </div>
        <Link
          to={christmasMenuPath}
          className="inline-flex items-center gap-2 font-semibold text-primary underline underline-offset-4 hover:no-underline"
        >
          {isDutch ? "Bekijk de kerstmenu’s" : "View Christmas menus"}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
