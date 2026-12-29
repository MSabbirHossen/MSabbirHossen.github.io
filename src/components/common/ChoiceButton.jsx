/** One option in a single-choice group on a navy band. */
export default function ChoiceButton({ selected, className = '', children, ...props }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={`min-h-13 cursor-pointer rounded-xs border-2 px-5 text-xl font-semibold transition-colors ${
        selected
          ? 'border-white bg-white text-navy'
          : 'border-navy-line text-white hover:border-white'
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
