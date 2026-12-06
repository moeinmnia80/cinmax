import { Suspense, useId } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ScrollFill, Typewriter } from "@moeinmnia/motion/react";

import { Container } from "@/features/server";
import { getMovies } from "@/data/movies";
import { MovieList } from "./MovieList";

export const Movies = () => {
  const id = useId();
  const movies = getMovies({ limit: 6 });

  return (
    <section
      aria-labelledby={id}
      className="relative w-full border-t border-foreground/5 overflow-hidden"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute top-20 left-20 -z-10 block size-56 rounded-full bg-[radial-gradient(circle,oklch(0.577_0.245_27.325/0.2)_0%,transparent_70%)]"
      />

      <Container className="flex flex-col justify-center gap-4 w-full bg-foreground/5 py-10">
        <div className="flex items-center justify-between">
          <div>
            <div className="uppercase text-destructive">
              <span>—</span>
              <Typewriter
                speed={15}
                delay={400}
                caret={false}
                className="text-lg font-semibold tracking-wider ms-1"
              >
                new releases
              </Typewriter>
            </div>
            <ScrollFill
              as="h2"
              id={id}
              className="text-5xl font-black uppercase"
            >
              movies
            </ScrollFill>
          </div>

          <Link
            href="/movies"
            prefetch={false}
            className="inline-flex items-center gap-1 min-h-8 px-1 text-foreground/65 hover:text-foreground transition-colors tracking-wider capitalize"
          >
            view all
            <ChevronRight size={15} />
          </Link>
        </div>

        <Suspense fallback={null}>
          <MovieList data={movies} />
        </Suspense>
      </Container>
    </section>
  );
};
