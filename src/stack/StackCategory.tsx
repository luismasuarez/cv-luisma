import StackItem from "./StackItem";

type Item = {
  name: string;
  icon: string;
};

type Props = {
  title: string;
  items: Item[];
};

const StackCategory = ({ title, items }: Props) => {
  return (
    <section className="bg-white rounded-lg p-4 shadow-sm">
      <h3 className="text-sm font-semibold text-slate-800 uppercase tracking-wide mb-3">
        {title}
      </h3>
      <div className="flex flex-col gap-2">
        {items.map((item) => (
          <StackItem key={item.name} text={item.name} icon={item.icon} />
        ))}
      </div>
    </section>
  );
};

export default StackCategory;
