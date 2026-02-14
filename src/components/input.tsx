interface Props {
  styles?: string;
  label: string;
  unit: string;
  position?: 'right' | 'left';  
  error: boolean;
}

export const Input = ({ styles = "", label, unit, position = "right", error, ...props }: Props) => {
  return (
    <div className={`${styles} md:w-full`}>
      <label htmlFor={label} className="inline-block mb-3 text-Slate-700">
        {label}
      </label>

      <div className="relative ">
        <input
          {...props}
          type="number"
          step="0.01"
          id={label}          
          className={`outline  cursor-pointer focus:outline-Lime peer rounded-sm w-full h-11.5 overflow-hidden font-Plus-Jakarta-Sans font-bold text-lg text-Slate-900
          [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${position == "right" ? "pl-4" : "pl-14"} ${error ? "outline-Red" : "outline-Slate-500"} `}
        />
        <span
          className={` peer-focus:bg-Lime  absolute top-0 px-4 h-full grid place-content-center ${position === "right" ? "right-0 rounded-r-sm" : "left-0 rounded-l-sm"}  font-bold ${error ? "bg-Red text-White" : "bg-Slate-100 text-Slate-700"} `}
        >
          {unit}
        </span>
      </div>
      {error && <p className="text-Red text-xs mt-1">This field is required</p>}
    </div>
  );
};
