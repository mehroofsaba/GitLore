import {QueryClient,QueryClientProvider} from '@tanstack/react-query'
const client=new QueryClient()
export function GitHubProvider({children}){return <QueryClientProvider client={client}>{children}</QueryClientProvider>}
