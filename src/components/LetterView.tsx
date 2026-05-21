type LetterViewProps = {
  letter: string;
};

export function LetterView({ letter }: LetterViewProps) {
  const paragraphs = letter.trim().split(/\n\n+/);

  return (
    <article className="letter">
      {paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </article>
  );
}
