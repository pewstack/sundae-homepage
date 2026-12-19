import { cn } from '@sundae/design-system/lib/utils';
import type { SiteSection } from '@/libs/Site';

/**
 * One band of the page: an anchor target, a heading pair and its content.
 * @param props The anchor id, the heading pair, the content and any extra classes.
 * @returns The rendered section.
 */
export function PageSection(props: {
  id: SiteSection;
  title: string;
  body: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={props.id}
      className={cn(
        'scroll-mt-[76px] border-t border-border py-[clamp(48px,7vw,88px)]',
        props.className,
      )}
    >
      <div className="page-container">
        <div className="max-w-[46rem]">
          <h2 className="text-heading-1 text-heading">{props.title}</h2>
          <p className="mt-3 text-body-lg text-subtle-foreground">{props.body}</p>
        </div>

        <div className="mt-[clamp(28px,4vw,48px)]">{props.children}</div>
      </div>
    </section>
  );
}
