import { AUTHOR, SOCIAL_LINKS } from "@/config/author";
import { COPY } from "@/config/copy";

export default function AuthorProfile() {
  return (
    <div className="space-y-5">
      <dl className="grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-slate-400">{COPY.author.education}</dt>
          <dd>{AUTHOR.education}</dd>
        </div>
        <div>
          <dt className="text-slate-400">{COPY.author.location}</dt>
          <dd>{AUTHOR.location}</dd>
        </div>
        <div>
          <dt className="text-slate-400">{COPY.author.phone}</dt>
          <dd>
            <a href={AUTHOR.phoneUrl} className="text-sky-200 underline">
              {AUTHOR.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-slate-400">{COPY.author.email}</dt>
          <dd>
            <a
              href={AUTHOR.emailUrl}
              className="break-all text-sky-200 underline"
            >
              {AUTHOR.email}
            </a>
          </dd>
        </div>
      </dl>
      <h3 className="text-sm font-semibold">{COPY.author.social}</h3>
      <ul className="divide-y divide-slate-800">
        {SOCIAL_LINKS.map((link) => {
          const Icon = link.icon;
          return (
            <li key={link.platform}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-sm py-3 hover:bg-slate-800"
              >
                <Icon className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-sm font-medium">
                    {link.platform}
                  </span>
                  <span className="block break-all text-xs text-slate-300">
                    {link.handle}
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
