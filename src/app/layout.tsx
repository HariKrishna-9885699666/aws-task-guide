import "./globals.css";
import { AppProvider } from "@/components/layout/AppProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { COPY } from "@/config/copy";
import { SITE_METADATA } from "@/config/site";

export const metadata = SITE_METADATA;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-sky-800">
        <a
          href="#main-content"
          className="sr-only rounded-lg bg-slate-900 p-3 focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
        >
          {COPY.app.skip}
        </a>
        <AppProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main
              id="main-content"
              tabIndex={-1}
              className="mx-auto w-full min-w-0 max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
            >
              {children}
            </main>
            <Footer />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
