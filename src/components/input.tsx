import { HTMLAttributes, InputHTMLAttributes } from "react";

interface IInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  container?: HTMLAttributes<HTMLDivElement>["className"];
}

export function Input(props: IInputProps) {
  const {
    name,
    placeholder,
    label,
    error,
    container,
    ...rest
  } = props;

  return (
    <div className={`flex flex-col gap-2 ${container}`}>
      {label && <label htmlFor={name}>{label}</label>}

      <input
        id={name}
        name={name}
        placeholder={placeholder}
        className="bg-gray-900/50 rounded-md px-4 py-2 border-2 border-gray-800"
        {...rest}
      />
      
      {error && <span className="text-sm text-red-400">{error}</span>}
    </div>
  )
}