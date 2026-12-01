import { cn } from '@/lib/utils';

/**
 * Renders a resume-style description. Several lines become a bullet list, and a short
 * "Label：" / "Label: " prefix on a line is emphasised.
 */
export default function DescriptionList({ text, className }: { text: string; className?: string }) {
  const lines = text.split('\n').map(line => line.trim()).filter(Boolean);
  if (lines.length < 2) {
    return <p className={cn('mt-2 text-sm text-muted-foreground leading-relaxed', className)}>{text}</p>;
  }
  return (
    <ul className="mt-3 space-y-2">
      {lines.map((line, index) => {
        const match = line.match(/^([^：:]{1,24})(：|:\s+)(.+)$/);
        return (
          <li key={index} className={cn('flex gap-2.5 text-sm text-muted-foreground leading-relaxed', className)}>
            <span className="mt-[0.65em] h-1 w-1 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
            <span>
              {match ? <><span className="font-medium text-foreground">{match[1]}</span>{match[2]}{match[3]}</> : line}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
