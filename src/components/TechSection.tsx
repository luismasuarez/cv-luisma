import { LiaNodeJs } from "react-icons/lia";
import {
  SiDocker,
  SiExpo,
  SiExpress,
  SiGo,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiRabbitmq,
  SiReact,
  SiReacthookform,
  SiShadcnui,
  SiTailwindcss,
  SiTanstack,
  SiTypescript,
  SiVite,
  SiZod,
} from "react-icons/si";
import AsideSection from "./AsideSection";
import AsideItem from "./ContactItem";

const TechSection = () => {
  return (
    <AsideSection title="Tecnologías">
      <div className="grid grid-cols-2 gap-x-3">
        <AsideItem text="React" icon={<SiReact color="#fff" />} />
        <AsideItem text="React Native" icon={<SiReact color="#fff" />} />
        <AsideItem text="Expo" icon={<SiExpo color="#fff" />} />
        <AsideItem text="TypeScript" icon={<SiTypescript color="#fff" />} />
        <AsideItem text="Vite" icon={<SiVite color="#fff" />} />
        <AsideItem text="Next.js" icon={<SiNextdotjs color="#fff" />} />
        <AsideItem text="Tailwind CSS" icon={<SiTailwindcss color="#fff" />} />
        <AsideItem text="shadcn/ui" icon={<SiShadcnui color="#fff" />} />
        <AsideItem
          text="React Hook Form"
          icon={<SiReacthookform color="#fff" />}
        />
        <AsideItem text="Zod" icon={<SiZod color="#fff" />} />
        <AsideItem text="TanStack Query" icon={<SiTanstack color="#fff" />} />
        <AsideItem text="Node" icon={<LiaNodeJs color="#fff" />} />
        <AsideItem text="NestJS" icon={<SiNestjs color="#fff" />} />
        <AsideItem text="Express" icon={<SiExpress color="#fff" />} />
        <AsideItem text="Prisma" icon={<SiPrisma color="#fff" />} />
        <AsideItem text="PostgreSQL" icon={<SiPostgresql color="#fff" />} />
        <AsideItem text="RabbitMQ" icon={<SiRabbitmq color="#fff" />} />
        <AsideItem text="Docker" icon={<SiDocker color="#fff" />} />
        <AsideItem text="Go" icon={<SiGo color="#fff" />} />
        <AsideItem text="Python" icon={<SiPython color="#fff" />} />
      </div>
    </AsideSection>
  );
};

export default TechSection;
