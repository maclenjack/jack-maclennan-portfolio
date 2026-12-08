import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';

/**
 * Data shape for a single card in the list.
 *
 * @property id - Unique identifier for the card.
 * @property href - Link target for the card.
 * @property imageSrc - Source URL for the card image.
 * @property imageFit - Optional image fit style (`cover` or `contain`).
 * @property title - Card title.
 * @property subtitle - Card subtitle.
 * @property description - Optional card description.
 * @property startDate - Optional start date in YYYY-MM format.
 * @property endDate - Optional end date in YYYY-MM format, or 'present' for current roles.
 */
export type CardListItemData = {
  id: string;
  href: string;
  imageSrc: string;
  imageFit?: string;
  title: string;
  subtitle: string;
  description?: string;
  startDate?: string;
  endDate?: string;
};

/**
 * Props for the {@link CardListItem} component.
 *
 * @property item - The data for this card.
 * @property eager - Whether this card image should load immediately.
 */
interface CardListItemProps {
  item: CardListItemData;
  eager?: boolean;
}

/**
 * Format date string from YYYY-MM to MMM YYYY
 */
function formatDate(dateString: string): string {
  if (dateString === 'present') return 'Present';
  const match = dateString.match(/(\d{4})-(\d{2})/);
  if (match) {
    const date = new Date(`${match[1]}-${match[2]}-01`);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  }
  return dateString;
}

/**
 * Renders a single card with image, title, and subtitle.
 *
 * @param item - The card data.
 * @returns The rendered CardListItem component.
 * @includeExample src/components/card-list/CardList.tsx[27:29]
 * @source
 */
export default function CardListItem({ item, eager = false }: CardListItemProps) {
  return (
    <li className="rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-700 dark:bg-slate-800">
      <Link
        href={item.href}
        className="block overflow-hidden rounded-xl focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        <div className="relative h-44 w-full bg-slate-100">
          <Image
            src={item.imageSrc}
            alt={item.title}
            fill
            sizes="(min-width: 1280px) 352px, (min-width: 640px) 50vw, 100vw"
            loading={eager ? 'eager' : 'lazy'}
            className={clsx({
              'object-contain': item.imageFit === undefined,
              'object-cover': item.imageFit === 'cover'
            })}
          />
        </div>
        <div className="p-4">
          <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{item.title}</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{item.subtitle}</p>
          {(item.startDate || item.endDate) && (
            <div className="mt-2 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>
                {item.startDate ? formatDate(item.startDate) : ''}
                {item.startDate && item.endDate && ' - '}
                {item.endDate ? (item.endDate === 'present' ? 'Present' : formatDate(item.endDate)) : ''}
              </span>
            </div>
          )}
        </div>
      </Link>
    </li>
  );
}
