interface Props {
  label: string;
}

export const Radio = ({ label, ...props }: Props) => {
  return (
    <label
      htmlFor={label}
      className="border border-Slate-500 rounded-sm px-2 flex items-center gap-2 w-full h-11.5 mb-3 cursor-pointer font-bold text-Slate-900 hover:border-Lime has-checked:border-Lime has-checked:bg-Lime/10"
    >
      <div className="flex items-center justify-center relative">
        <input
          {...props}
          type="radio"
          value={label}          
          id={label}
          className="appearance-none ring-2 ring-Slate-700 size-4 rounded-full checked:ring-Lime peer"
        />
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-2  bg-Slate-700 rounded-full scale-0 peer-checked:scale-100 peer-checked:bg-Lime transition-transform"></span>
      </div>

      <span>{label}</span>
    </label>
  );
};
