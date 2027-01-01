export function normalise(repo){const prs=repo.pullRequests.nodes
 const reviews=prs.flatMap(p=>p.reviews.nodes.filter(r=>r.author&&p.author&&r.author.login!==p.author.login).map(r=>({from:r.author.login,to:p.author.login,number:p.number,url:r.url,date:r.submittedAt})))
 const days=prs.filter(p=>p.mergedAt).map(p=>(new Date(p.mergedAt)-new Date(p.createdAt))/864e5).sort((a,b)=>a-b),m=days.length>>1
 return {reviews,summary:{sampled:prs.length,merged:days.length,unmerged:prs.filter(p=>p.state==='CLOSED').length,open:prs.filter(p=>p.state==='OPEN').length,
  medianDaysToMerge:days.length?+(days.length%2?days[m]:(days[m-1]+days[m])/2).toFixed(1):null}}}
