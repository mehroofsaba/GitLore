import { useStore, useGH, State } from "../core";
import { RepositoryCard } from "../components/repository/RepositoryCard";
function SavedRow({ n }) {
  const q = useGH(`/repos/${n}`);
  return <State q={q}>{(r) => <RepositoryCard r={r} />}</State>;
}
export function Saved() {
  const s = useStore((s) => s.saved);
  return (
    <>
      <h1>Saved repositories</h1>
      {s.length ? (
        s.map((n) => <SavedRow key={n} n={n} />)
      ) : (
        <p>Nothing saved yet. Open a repository and select Save.</p>
      )}
    </>
  );
}
export function Settings() {
  const s = useStore();
  const logout = async () => {
    const r = await fetch("/api/auth/logout", { method: "POST" });
    if (r.ok) {
      s.set({ user: null, saved: [], recent: [], repo: "" });
      location.reload();
    }
  };
  return (
    <>
      <h1>Settings</h1>
      <h2>Theme</h2>
      <div className="row">
        {["auto", "dark", "light"].map((t) => (
          <button
            key={t}
            className={s.theme === t ? "on" : ""}
            onClick={() => s.set({ theme: t })}
          >
            {t}
          </button>
        ))}
      </div>
      <h2>GitHub</h2>
      {s.user ? (
        <div className="row">
          <img src={s.user.avatar} alt="" width="36" height="36" />
          <span>Connected as {s.user.login}</span>
          <button onClick={logout}>Disconnect</button>
        </div>
      ) : (
        <>
          <p>
            You’ll sign in on github.com. GitLore never sees your password and
            asks only for read access. GitLore is an independent project, not
            affiliated with GitHub.
          </p>
          <a className="btn primary" href="/api/auth/login">
            Connect GitHub
          </a>
        </>
      )}
    </>
  );
}
export function About() {
  return (
    <>
      <h1>About GitLore</h1>
      <p>
        Software is more than code. It is a living history of decisions,
        collaborations, experiments and unfinished ideas.
      </p>
    </>
  );
}
