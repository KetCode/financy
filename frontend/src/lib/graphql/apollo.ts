import { useAuthStore } from "@/stores/auth"
import { ApolloClient, ApolloLink, CombinedGraphQLErrors, HttpLink, InMemoryCache, Observable } from "@apollo/client"
import { ErrorLink } from "@apollo/client/link/error";
import { SetContextLink } from "@apollo/client/link/context"
import { refreshAccessToken } from "../auth";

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

const errorLink = new ErrorLink(({ error, operation, forward }) => {
  const isUnauth = CombinedGraphQLErrors.is(error) && error.errors.some((e) => e.message === "Usuário não autenticado!")

  if (!isUnauth || operation.operationName === "RefreshToken") return

  return new Observable((observer) => {
    refreshAccessToken()
      .then((newToken) => {
        if (!newToken) {
          useAuthStore.getState().logout()
          apolloClient.clearStore().finally(() => {
            if (window.location.pathname !== "/login") window.location.replace("/login")
          })
          observer.error(error)
          return
        }

        operation.setContext(({ headers = {} }) => ({
          headers: {
            ...headers,
            Authorization: `Bearer ${newToken}`,
          },
        }))

        forward(operation).subscribe({
          next: (val) => observer.next(val),
          error: (err) => observer.error(err),
          complete: () => observer.complete(),
        })
      })
      .catch((err) => observer.error(err))
  })
})

export const apolloClient = new ApolloClient({
  link: ApolloLink.from([errorLink, authLink, httpLink]),
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: "cache-and-network"
    }
  }
})