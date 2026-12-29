/** A pressable option on a page surface; ChoiceButton is the navy-band version. */
export default function OptionButton({ selected, className = '', children, ...props }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={`min-h-11 cursor-pointer rounded-xs border px-4 text-lg transition-colors ${
        selected
          ? 'border-accent-primary-dark bg-accent-primary-dark font-semibold text-white'
          : 'border-line text-primary hover:border-accent-primary'
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
