import { useState } from "react";
import { Link } from "react-router-dom";

interface ProjectListItemProps {
  id: string;
  title: string;
  tags: string[];
  meta: string;
  image: string;
}

export function ProjectListItem({
  id,
  title,
  tags,
  meta,
  image,
}: ProjectListItemProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      to={`/projetos/${id}`}
      className={`group block border-b border-separator transition-colors duration-300 ${
        isHovered ? "bg-accent" : ""
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="container-wide py-5 md:py-6">
        <div className="flex items-center justify-between gap-4">
          {/* Title */}
          <h3
            className={`flex-1 text-lg font-sans uppercase tracking-wide transition-colors duration-300 md:text-xl lg:text-2xl ${
              isHovered ? "text-accent-foreground" : "text-foreground"
            }`}
          >
            {title}
          </h3>

          {/* Tags */}
          <div className="hidden items-center gap-2 sm:flex">
            {tags.map((tag) => (
              <span
                key={tag}
                className={`border px-3 py-1 text-[10px] uppercase tracking-widest transition-colors duration-300 md:text-xs ${
                  isHovered
                    ? "border-accent-foreground text-accent-foreground"
                    : "border-separator text-muted-foreground"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Period / status */}
          <span
            className={`text-xs uppercase tracking-widest transition-colors duration-300 md:text-sm ${
              isHovered ? "text-accent-foreground" : "text-muted-foreground"
            }`}
          >
            {meta}
          </span>

          {/* Hover Image */}
          <div
            className={`pointer-events-none fixed right-8 top-1/2 z-40 aspect-[3/4] w-64 -translate-y-1/2 transition-all duration-300 lg:right-32 lg:w-80 ${
              isHovered
                ? "translate-x-0 opacity-100"
                : "translate-x-4 opacity-0"
            }`}
          >
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
