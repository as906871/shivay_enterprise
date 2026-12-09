// import { ArrowUpRight } from 'lucide-react'; // used by the big footer wordmark (commented out below)
import Logo from '../ui/Logo';
import { FacebookIcon, InstagramIcon, LinkedinIcon } from '../ui/SocialIcons';
import { NAV_LINKS, SITE } from '../../config';
// import { Reveal } from '../ui/Reveal'; // used by the big footer wordmark (commented out below)

export default function Footer() {
  const socials = [
    { href: SITE.socials.instagram, label: 'Instagram', Icon: InstagramIcon },
    { href: SITE.socials.facebook, label: 'Facebook', Icon: FacebookIcon },
    { href: SITE.socials.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
  ];

  return (
    <footer className="mt-24 bg-ink text-paper sm:mt-32">
      <div className="container-site">
        <div className="grid gap-12 border-b border-paper/10 py-16 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo light />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/60">
              Residential, commercial and turnkey construction across Maharashtra. Honest quotes, steady progress, and buildings
              made to last decades.
            </p>
            <div className="mt-6 flex gap-2">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-paper/15 text-paper/70 transition hover:border-clay hover:bg-clay hover:text-paper"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="label !text-paper/40">Explore</p>
              <ul className="mt-4 space-y-3 text-sm">
                {NAV_LINKS.map((l) => (
                  <li key={l.id}>
                    <a href={`#${l.id}`} className="text-paper/75 transition hover:text-clay-light">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label !text-paper/40">Services</p>
              <ul className="mt-4 space-y-3 text-sm text-paper/75">
                <li>New homes</li>
                <li>Commercial</li>
                <li>Renovation</li>
                <li>Architecture</li>
                <li>Turnkey</li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="label !text-paper/40">Contact</p>
              <ul className="mt-4 space-y-3 text-sm text-paper/75">
                <li>
                  <a href={SITE.phoneHref} className="hover:text-clay-light">{SITE.phone}</a>
                </li>
                <li>
                  <a href={`mailto:${SITE.email}`} className="break-all hover:text-clay-light">{SITE.email}</a>
                </li>
                <li>{SITE.address}</li>
              </ul>
            </div>
          </div>
        </div>

        {/* <Reveal className="overflow-hidden py-10">
          <a href="#top" className="group flex items-end justify-between gap-6">
            <span className="font-display text-[15vw] font-light leading-[0.8] tracking-tighter text-paper/90 transition-colors group-hover:text-clay-light lg:text-[11rem]">
              {SITE.shortName}
            </span>
            <span className="mb-2 hidden h-16 w-16 shrink-0 place-items-center rounded-full border border-paper/20 transition group-hover:-rotate-45 group-hover:border-clay group-hover:bg-clay sm:grid">
              <ArrowUpRight size={24} />
            </span>
          </a>
        </Reveal> */}

        <div className="flex flex-col gap-3 border-t border-paper/10 py-6 text-xs text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p className="font-mono uppercase tracking-[0.2em]">Built brick by brick · Est. {SITE.founded}</p>
        </div>
      </div>
    </footer>
  );
}
