interface SplitWordsProps {
    text: string;
    className?: string;
}

/**
 * Memecah teks jadi per kata. Animasinya dijalankan GSAP + ScrollTrigger
 * dari app/page.tsx (target: `.gsap-word-heading .gsap-word`).
 */
export default function SplitWords({ text, className = "" }: SplitWordsProps) {
    return (
        <span className={`inline-flex flex-wrap gap-x-[0.28em] ${className}`}>
            {text.split(" ").map((word, idx) => (
                <span
                    key={`${word}-${idx}`}
                    className="gsap-word inline-block will-change-transform"
                >
                    {word}
                </span>
            ))}
        </span>
    );
}