import ContactSection from "../components/ContactSection";
import ProfileImage from "../components/ProfileImage";
import ProfileInfo from "../components/ProfileInfo";
import INFO from "../assets/cv.json";
import STACK from "./stack.json";
import StackCategory from "./StackCategory";

const StackApp = () => {
  return (
    <div className="flex flex-col justify-center items-center p-10">
      <div className="w-[794px] min-h-[1123px] shadow-xl flex rounded-md overflow-hidden">
        <aside className="w-[35%] flex flex-col items-center bg-slate-800 py-4">
          <ProfileImage />
          <ProfileInfo name={INFO.name} work={STACK.specialty} />

          <div className="w-full flex flex-col justify-start items-start px-4">
            <ContactSection />
          </div>
        </aside>

        <main className="w-[65%] bg-slate-200 p-6">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            Tecnologías
          </h2>
          <div className="grid grid-cols-2 gap-4 content-start">
            {STACK.categories.map((category) => (
              <StackCategory
                key={category.title}
                title={category.title}
                items={category.items}
              />
            ))}

            <StackCategory
              title={STACK.explored.title}
              items={STACK.explored.items}
              className="col-span-2"
              muted
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default StackApp;
