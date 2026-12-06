import { Suspense } from "react";
import { Reveal } from "@moeinmnia/motion/react";

import { Container } from "@/features/server";
import { BroadcastShow } from "./BroadcastShow";
import { getBroadcasts } from "@/data/broadcast";
import { BroadcastHeader } from "./BroadcastHeader";

export function Broadcast() {
  const broadcast = getBroadcasts();
  return (
    <Container className="relative overflow-hidden">
      <Reveal variant="fade" delay={150} className="w-full bg-background">
        <section className="relative flex items-center w-full py-14 sm:py-10">
          <div
            aria-hidden
            className="pointer-events-none absolute left-[15%] top-12 size-48 rounded-full bg-destructive/10 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 bottom-0 size-56 rounded-full bg-destructive/5 blur-2xl"
          />

          <div className="relative flex flex-col items-center gap-10 w-full">
            <BroadcastHeader />
            <Suspense fallback={null}>
              <BroadcastShow data={broadcast} />
            </Suspense>
          </div>
        </section>
      </Reveal>
    </Container>
  );
}
