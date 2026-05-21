import { useState } from "react";
import { FlowerDecoration } from "./components/FlowerDecoration";
import { LetterView } from "./components/LetterView";
import { MonthNavigator } from "./components/MonthNavigator";
import { PolaroidCard } from "./components/PolaroidCard";
import {
  monthDocLinks,
  monthEntries,
  tenthMonthLetter,
  TOTAL_MONTHS,
} from "./data/months";

function App() {
  const [currentMonth, setCurrentMonth] = useState(TOTAL_MONTHS);

  const goPrevious = () => setCurrentMonth((m) => Math.max(1, m - 1));
  const goNext = () => setCurrentMonth((m) => Math.min(TOTAL_MONTHS, m + 1));

  const previousMonths = monthEntries
    .filter((entry) => entry.month < currentMonth)
    .sort((a, b) => b.month - a.month);

  return (
    <div className="page">
      <FlowerDecoration className="page__flower page__flower--left" />
      <FlowerDecoration className="page__flower page__flower--right" flip />

      <header className="page__header">
        <p className="page__title">us.</p>
      </header>

      <main className="page__main">
        <MonthNavigator
          currentMonth={currentMonth}
          onPrevious={goPrevious}
          onNext={goNext}
        />

        {currentMonth === TOTAL_MONTHS ? (
          <section className="page__section" aria-labelledby="letter-heading">
            <h1 id="letter-heading" className="visually-hidden">
              Ten month letter
            </h1>
            <LetterView letter={tenthMonthLetter} />
          </section>
        ) : (
          <section className="page__section page__section--single">
            <PolaroidCard
              month={currentMonth}
              href={monthDocLinks[currentMonth]}
              size="lg"
            />
            <p className="page__hint">Tap the card to open this month&apos;s gift</p>
          </section>
        )}
      </main>

      <footer className="page__footer">
        <p className="page__signature">s+g</p>
      </footer>
    </div>
  );
}

export default App;
