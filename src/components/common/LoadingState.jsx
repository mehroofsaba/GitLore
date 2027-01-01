export function LoadingState({label='Reading the archive…'}){return <div role="status"><p>{label}</p>{[90,70,80].map(w=><div key={w} className="pulse" style={{width:w+'%'}}/>)}</div>}
