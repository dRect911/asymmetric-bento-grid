import GMCard from "@/components/glassmorphic-card";
import clsx from "clsx";
import Image from "next/image";
import Skeleton from "../components/skeleton";

const skills: Skill[] = [
  {
    id: 1,
    title: "Web Development",
    description:
      "Mastering HTML, CSS, JavaScript, and frameworks like Next.js and Tailwind.",
    icon: "⚡",
    accentColor: "rose",
  },
  {
    id: 2,
    title: "UI/UX Design",
    description:
      "Crafting intuitive and visually pleasing interfaces with Figma & Adobe Suite.",
    icon: "🎨",
    accentColor: "gold",
  },
  {
    id: 3,
    title: "3D & Motion",
    description:
      "Creating interactive 3D elements, animations, and parallax effects with Three.js & GSAP.",
    icon: "🌀",
    accentColor: "steel-pink",
  },
  {
    id: 4,
    title: "Productivity",
    description:
      "Efficient workflow with task organization, Git, and project management tools.",
    icon: "📈",
    accentColor: "safety-orange",
  },
  {
    id: 5,
    title: "Personal Projects",
    description:
      "Building side projects to experiment with design, interactivity, and tech stack.",
    icon: "",
    accentColor: "violet",
  },
];

export default function Home() {
  return (
    <main
      id="main-container"
      className="font-sans w-screen lg:h-screen py-20 min-h-screen bg-green-100/0 flex min-w-screen items-center justify-center "
    >
      <div className="container h-full bg-green-200/0 p-0 pb-8 lg:py-0">
        {/* parent container */}
        <div className="hidden lg:grid size-full p-4 gap-4 bg-green-300/0 grid-cols-1 lg:grid-cols-5 grid-rows-3 lg:grid-rows-4 ">
          <Skeleton
            className="w-full lg:w-auto shrink-0 col-span-1 lg:col-span-3 row-span-1 lg:row-span-2"
            skill={skills[0]}
          />
          <Skeleton
            className="w-full lg:w-auto shrink-0 col-span-1 lg:col-span-2 row-span-1 lg:row-span-2"
            skill={skills[2]}
          />
          <div className="hidden lg:grid grid-cols-2 grid-rows-2 gap-4 col-span-2 row-span-2">
            <Skeleton className="col-span-2 row-span-1 bg-neutral-200" />
            <Skeleton className="col-span-2 row-span-1 bg-neutral-200" />
          </div>
          <div className="bg-blue-400/0 w-full lg:w-auto grid grid-cols-3 grid-rows-2 gap-4 col-span-3 row-span-2">
            <Skeleton
              className="col-span-3 lg:col-span-2 row-span-2"
              skill={skills[3]}
            />
            <Skeleton className="hidden lg:block col-span-1 row-span-2" />
          </div>
        </div>



{/* mobile container */}
        <div className="flex flex-col lg:hidden size-full p-4 gap-4 bg-green-300/0 ">
          <Skeleton
            className="w-full h-100"
            skill={skills[0]}
          />
          <Skeleton
            className="w-full h-100"
            skill={skills[2]}
          />
          <Skeleton
              className="w-full h-100"
              skill={skills[3]}
            />
        </div>
      </div>

      {/* {skills.map((i) => (
            <GMCard key={i.id} skill={i} />
          ))} */}
    </main>
  );
}
