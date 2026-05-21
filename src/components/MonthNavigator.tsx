type MonthNavigatorProps = {
  currentMonth: number;
  onPrevious: () => void;
  onNext: () => void;
};

export function MonthNavigator({
  currentMonth,
  onPrevious,
  onNext,
}: MonthNavigatorProps) {
  const canGoBack = currentMonth > 1;
  const canGoForward = currentMonth < 10;

  return (
    <nav className="navigator" aria-label="Month navigation">
      <button
        type="button"
        className="navigator__arrow"
        onClick={onPrevious}
        disabled={!canGoBack}
        aria-label="Previous month"
      >
        ‹
      </button>
      <span className="navigator__current" aria-live="polite">
        {currentMonth === 10
          ? "our ten months"
          : `our ${currentMonth} months`}
      </span>
      <button
        type="button"
        className="navigator__arrow"
        onClick={onNext}
        disabled={!canGoForward}
        aria-label="Next month"
      >
        ›
      </button>
    </nav>
  );
}
