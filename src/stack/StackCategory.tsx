import StackItem from "./StackItem";

type Item = {
  name: string;
  icon: string;
};

type Props = {
  title: string;
  items: Item[];
  className?: string;
  muted?: boolean;
};

const StackCategory = ({
  title,
  items,
  className = "",
  muted = false,
}: Props) => {
  return (
    <section
      className={`rounded-lg p-4 shadow-sm ${
        muted
          ? "bg-slate-100 border border-dashed border-slate-300"
          : "bg-white"
      } ${className}`}
    >
      <h3
        className={`text-sm font-semibold uppercase tracking-wide mb-3 ${
          muted ? "text-slate-500" : "text-slate-800"
        }`}
      >
        {title}
      </h3>
      <div
        className={
          muted
            ? "flex flex-row flex-wrap gap-x-4 gap-y-2"
            : "flex flex-col gap-2"
        }
      >
        {items.map((item) => (
          <StackItem key={item.name} text={item.name} icon={item.icon} />
        ))}
      </div>
    </section>
  );
};

export default StackCategory;
