import { SundaeWordmark } from '@sundae/design-system/components/wordmark';
import { cn } from '@sundae/design-system/lib/utils';

export function Wordmark(props: { className?: string }) {
  return (
    <SundaeWordmark
      label="Sundae"
      className={cn('w-[clamp(108px,16vw,144px)] text-wordmark', props.className)}
      src="/brand/sundae.svg"
    />
  );
}
