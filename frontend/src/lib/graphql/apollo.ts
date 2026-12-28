import { useAuthStore } from "@/stores/auth"
import { ApolloClient, ApolloLink, CombinedGraphQLErrors, HttpLink, InMemoryCache } from "@apollo/client"
import { ErrorLink } from "@apollo/client/link/error";
import { SetContextLink } from "@apollo/client/link/context"

const httpLink = new HttpLink({
  uri: import.meta.env.VITE_API_URL
})

const authLink = new SetContextLink((prevContext) => {
  const token = useAuthStore.getState().token
  return {
    headers: {
      ...prevContext.headers,
      authorization: token ? `Bearer ${token}` : ""
    }
  }
})

let loggingOut = false

const errorLink = new ErrorLink(({ error }) => {
  const isUnauth = CombinedGraphQLErrors.is(error) && error.errors.some((e) => e.message === "Usuário não autenticado!")

  if (!isUnauth && loggingOut) return
  loggingOut = true

  useAuthStore.getState().logout()
  apolloClient.clearStore().finally(() => {
    if (window.location.pathname !== "/login") window.location.replace("/login")
  })
})

export const apolloClient = new ApolloClient({
  link: ApolloLink.from([errorLink, authLink, httpLink]),
  cache: new InMemoryCache(),
})