"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cloud } from "lucide-react";
import { useSettings } from "./AppProvider";
import { NAVIGATION } from "@/config/navigation";
import { COPY } from "@/config/copy";

export function Navbar() {
  const pathname = usePathname();
  const { settings } = useSettings();
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 px-4 pt-3 sm:px-6 sm:pt-0 lg:px-8">
        <Link
          href="/"
          className="flex min-h-11 w-fit min-w-0 items-center gap-2 rounded-sm sm:py-2"
        >
          <Cloud className="h-5 w-5 text-sky-300" aria-hidden="true" />
          <span className="text-sm font-semibold tracking-tight">
            {COPY.app.name}
          </span>
        </Link>
        <nav
          aria-label={COPY.navigation.main}
          className="order-last flex w-full items-center gap-5 sm:order-none sm:ml-auto sm:w-auto"
        >
          {NAVIGATION.map((item) => {
            const active =
              pathname === item.href ||
              item.matchPrefixes.some(
                (prefix) =>
                  pathname === prefix || pathname.startsWith(`${prefix}/`),
              );
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center border-b-2 py-3 text-sm ${active ? "border-sky-400 font-medium text-slate-100" : "border-transparent text-slate-400 hover:text-slate-100"}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <Link
          href="/settings/"
          className="ml-auto hidden min-h-11 items-center font-mono text-xs text-slate-400 hover:text-slate-100 md:inline-flex md:ml-0"
        >
          {settings.region}
        </Link>
      </div>
    </header>
  );
}
