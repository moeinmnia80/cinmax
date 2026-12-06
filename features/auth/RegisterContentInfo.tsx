import Image from "next/image";

export const RegisterContentInfo = () => {
  return (
    <div className="flex items-center gap-4">
      <div className="flex -space-x-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Image
            key={i}
            src={`/images/${i + 1}.webp`}
            alt=""
            width={64}
            height={64}
            className="size-8 rounded-full object-cover border-2 border-background"
          />
        ))}
      </div>
      <div>
        <p className="text-foreground text-sm font-bold">2.4M+ Members</p>
        <p className="text-foreground/65 text-xs">Join them today</p>
      </div>
    </div>
  );
};
