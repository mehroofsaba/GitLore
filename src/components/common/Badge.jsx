export function Badge({tone='muted',children}){return <span className="badge" style={{color:`var(--${tone})`}}>{children}</span>}
