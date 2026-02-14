import { Input, Radio, Button } from "../components";
import { useForm, type SubmitHandler } from "react-hook-form";
import { calculateMortgage, type MortgageType } from "../utils/calculateMortgage";
import { useContext } from "react";
import { PaymentContext } from "../contexts/payment-context";

interface Props {
  styles?: string;
}

interface Inputs  {
  mortgageAmount: number;
  mortgageTerm: number;
  interestRate: number;
  mortgageType: MortgageType;
};

export const Form = ({ styles = "" }: Props) => {
  
  const context = useContext(PaymentContext);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<Inputs>();

  const sendForm: SubmitHandler<Inputs> = (data) => {
    const { mortgageAmount, mortgageTerm, interestRate, mortgageType  } = data;
    const { monthlyPayment, totalRepay } = calculateMortgage(
      mortgageAmount,
      mortgageTerm,
      interestRate,
      mortgageType,
    );

    context.setResults({ monthlyPayment, totalRepay });
  };

  const handleClear = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    context.setResults({ monthlyPayment: 0, totalRepay: 0 });
    reset()
  }

  return (
    <form
      onSubmit={handleSubmit(sendForm)}
      className={`${styles} px-6 py-8 md:p-10 bg-White `}
    >
      <div className="md:flex md:justify-between md:items-center md:mb-10 ">
        <h1 className="text-2xl font-bold mb-2 md:mb-0">Mortgage Calculator</h1>
        <button onClick={handleClear} className="font-medium underline decoration-Slate-700 text-Slate-700 mb-6 cursor-pointer md:mb-0 ">
          Clear All
        </button>
      </div>

      <div className="flex flex-col gap-6 mb-6">
        <Input
          unit="$"
          position="left"
          label="Mortgage Amount"
          error={errors.mortgageAmount?.type === "required"}
          {...register("mortgageAmount", {
            required: true,
            valueAsNumber: true,
            min: { value: 0.01, message: "El valor debe ser mayor que 0" },
          })}
        />
        <div className="md:flex md:gap-6">
          <Input
            label="Mortgage Term"
            unit="years"
            error={errors.mortgageTerm?.type === "required"}
            {...register("mortgageTerm", {
              required: true,
              valueAsNumber: true,
              min: { value: 0.01, message: "El valor debe ser mayor que 0" },
            })}
          />

          <Input
            label="Interest Rate"
            unit="%"
            error={errors.interestRate?.type === "required"}
            {...register("interestRate", {
              required: true,
              valueAsNumber: true,
              min: { value: 0.01, message: "El valor debe ser mayor que 0" },
            })}
          />
        </div>
      </div>

      <h2 className="text-Slate-700 mb-3">Mortgage Type</h2>
      <div className="flex flex-col gap-3">
        <Radio
          label="Repayment"
          {...register("mortgageType", { required: true })}
        />
        <Radio
          label="Interest Only"
          {...register("mortgageType", { required: true })}
        />
      </div>
      {errors.mortgageType && (
        <p className="text-Red text-xs -mt-2">This field is required</p>
      )}
      <Button styles="mt-5 md:max-w-[314px] " />
    </form>
  );
};
