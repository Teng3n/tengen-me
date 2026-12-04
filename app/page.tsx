import Link from "next/link";
import { SiteShell } from "./components/site-shell";

export default function Home() {
  return (
    <SiteShell>
      <main>
        <section className="hero hero-simple section-shell">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Tengen.me · Servers · Projects</p>
            <h1>A home for the things I run, build, and keep online.</h1>
            <p className="lede">
              I&apos;m Tengen. Welcome to my corner of the internet—home to my game
              servers, projects, and whatever I decide to build next.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/servers">Server status</Link>
              <Link className="button button-secondary" href="/about">About me</Link>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
