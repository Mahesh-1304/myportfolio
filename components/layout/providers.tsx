"use client";

import { ThemeProvider } from "next-themes";
import SmoothScroll from "./smooth-scroll";

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
    >
      <SmoothScroll>
        {children}
      </SmoothScroll>
    </ThemeProvider>
  );
}