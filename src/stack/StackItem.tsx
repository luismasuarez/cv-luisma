import { getStackIcon } from "./icons";

type Props = {
  text: string;
  icon: string;
};

const StackItem = ({ text, icon }: Props) => {
  return (
    <div className="flex items-center gap-2">
      <span className="shrink-0">{getStackIcon(icon)}</span>
      <p className="text-sm text-slate-600">{text}</p>
    </div>
  );
};

export default StackItem;
