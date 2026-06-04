import "./globals.css";

import Providers from "@/components/layout/providers";
import Nav from "@/components/layout/nav";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white text-black dark:bg-black dark:text-white">
        <Providers>
          <Nav />
          {children}
        </Providers>
      </body>
    </html>
  );
}