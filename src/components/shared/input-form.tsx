import { Label } from "@radix-ui/react-label";
import { Input } from "../ui/input";

interface InputFormProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  required?: boolean;
}
const InputForm = ({ label, id, ...props }: InputFormProps) => {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>
        {label} { <span className="text-red-500">*</span>}
      </Label>
      <Input id={id} name={id} {...props}/>
    </div>
  );
};

export default InputForm;
