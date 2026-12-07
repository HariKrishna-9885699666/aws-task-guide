import { COPY } from "@/config/copy";
import { AuthorFloatingModal } from "./AuthorFloatingModal";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 px-4 py-4 text-xs text-slate-400 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <p className="max-w-xl">{COPY.app.footer}</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <p>{COPY.app.persistence}</p>
          <AuthorFloatingModal />
        </div>
      </div>
    </footer>
  );
}
