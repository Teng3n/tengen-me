import { SiteShell } from "../components/site-shell";

export const metadata = { title: "Servers · tengen.me", description: "There is no active game server right now." };

export default function ServersPage() {
  return (
    <SiteShell>
      <main className="inner-page section-shell">
        <header className="page-heading compact-heading">
          <p className="eyebrow"><span /> Servers</p>
          <h1>No active game server.</h1>
          <p>There isn&apos;t a current world up and running right now.</p>
        </header>
        <section className="server-empty-state" aria-labelledby="server-empty-heading">
          <p className="section-kicker">Current status</p>
          <h2 id="server-empty-heading">Between worlds.</h2>
          <p>When the next server goes live, its status and connection details will appear here.</p>
        </section>
      </main>
    </SiteShell>
  );
}
