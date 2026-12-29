import { useId, useState } from 'react';
import { HiChevronDown } from 'react-icons/hi';

/** A ruled row that opens to show its detail. */
export default function Disclosure({ title, children }) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="border-t border-line last:border-b">
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((value) => !value)}
          className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-6 py-4 text-start text-row leading-snug font-bold text-primary"
        >
          {title}
          <HiChevronDown
            aria-hidden="true"
            className={`h-6 w-6 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>
      </h3>
      <div id={panelId} hidden={!isOpen} className="max-w-[42em] pb-7 text-lg text-muted">
        {children}
      </div>
    </div>
  );
}
