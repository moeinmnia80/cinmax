import "@/app/globals.css";
import "@moeinmnia/motion/styles.css";
import type { Metadata } from "next";
import { barlowCondensed } from "@/lib/fonts";
import { ReduxProvider } from "@/components/ReduxProvider";
import { ToastContainer } from "@/components/ToastContainer";
import { QueryProvider } from "@/components/QueryProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { PerfscopeDev } from "@/components/perfscope-dev";

export const metadata: Metadata = {
  title: "cinmax",
  description: "follow your dreams",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body
        className={`${barlowCondensed.className} ${barlowCondensed.variable} min-h-full flex flex-col bg-background`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <QueryProvider>
            <ReduxProvider>
              <PerfscopeDev />
              {children}
            </ReduxProvider>
          </QueryProvider>
          <ToastContainer />
        </ThemeProvider>
      </body>
    </html>
  );
}
