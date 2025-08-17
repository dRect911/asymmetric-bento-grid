import clsx from 'clsx';
import React from 'react'

type Props = {
    className?: string;
    style?: React.CSSProperties;
    skill?: Skill; // Optional skill prop for dynamic styling
     // title: string;
  // description: string;

}

const Skeleton = (props: Props) => {


    const { className, style, skill } = props;




 // Static mapping of accent color keys to Tailwind class strings
  const accentClasses: Record<string, {
    border: string;
    ring: string;
    bg: string;
    text: string;
    bg0: string;
  }> = {
    rose: {
      border: "hover:border-rose/70",
      ring: "hover:ring-rose/30",
      bg: "hover:bg-rose/2",
      text: "group-hover:text-rose",
      bg0: "bg-rose/0",
    },
    gold: {
      border: "hover:border-gold/70",
      ring: "hover:ring-gold/30",
      bg: "hover:bg-gold/2",
      text: "group-hover:text-gold",
      bg0: "bg-gold/0",
    },
    "steel-pink": {
      border: "hover:border-steel-pink/70",
      ring: "hover:ring-steel-pink/30",
      bg: "hover:bg-steel-pink/2",
      text: "group-hover:text-steel-pink",
      bg0: "bg-steel-pink/0",
    },
    "safety-orange": {
      border: "hover:border-safety-orange/70",
      ring: "hover:ring-safety-orange/30",
      bg: "hover:bg-safety-orange/2",
      text: "group-hover:text-safety-orange",
      bg0: "bg-safety-orange/0",
    },
    violet: {
      border: "hover:border-violet/70",
      ring: "hover:ring-violet/30",
      bg: "hover:bg-violet/2",
      text: "group-hover:text-violet",
      bg0: "bg-violet/0",
    },
  };

    function getCardClasses(skill:Skill | undefined) {
      // fallback to gold if accent not found
        const accent = skill?.accentColor || "gold";
      const accentObj = accentClasses[accent] ?? accentClasses["gold"];
      return {
        container: clsx(
          "group bg-white/0 backdrop-blur-sm rounded-2xl border-2 border-neutral-200 ring-2 ring-neutral-100",
          accentObj.border,
          accentObj.ring,
          accentObj.bg,
          "p-4 row-span-1 col-span-1 transition-all cursor-pointer duration-300"
        ),
        inner: clsx(
          "size-full rounded-lg flex flex-col gap-2",
          accentObj.bg0
        ),
        title: clsx(
          "text-5xl font-bold transition-all duration-300",
          accentObj.text
        ),
      };
    }

    const classes = getCardClasses(skill);

  return (
    <div className={clsx(classes.container, (className ? className : ""))} >
        <div className={classes.inner}>
            {skill && (
                <>
                <h2 className={classes.title}>
          {skill.title}
        </h2>
        <p className="text-neutral-600 text-xl">
          {skill.description}
        </p>
                </>
            )}
        
      </div>
    </div>
  )
}

export default Skeleton