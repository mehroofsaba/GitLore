export function Button({variant,className='',...p}){return <button type="button" className={`${variant||''} ${className}`} {...p}/>}
