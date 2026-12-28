import { useAuthStore } from "@/stores/auth" // ajuste o caminho do seu store

const API_URL = import.meta.env.VITE_API_URL

export function isTokenExpired(token: string | null | undefined): boolean {
  if (!token) return true

  try {
    const parts = token.split(".")
    if (parts.length !== 3) return true

    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/")
    const payload = JSON.parse(atob(base64)) as { exp?: number }

    if (!payload.exp) return false
    return payload.exp * 1000 <= Date.now() + 5000 // margem de 5s
  } catch {
    return true
  }
}

let refreshPromise: Promise<string | null> | null = null

export async function refreshAccessToken(): Promise<string | null> {
  if (refreshPromise) return refreshPromise

  refreshPromise = (async () => {
    const { refreshToken, setToken } = useAuthStore.getState()
    if (!refreshToken) return null

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `
            mutation RefreshToken($refreshToken: String!) {
              refreshToken(refreshToken: $refreshToken)
            }
          `,
          variables: { refreshToken },
        }),
      })

      const json = (await response.json()) as {
        data?: { refreshToken?: string | null }
      }

      const newAccessToken = json.data?.refreshToken
      if (!newAccessToken) return null

      setToken(newAccessToken)
      return newAccessToken
    } catch {
      return null
    } finally {
      refreshPromise = null
    }
  })()

  return refreshPromise
}

export async function ensureValidSession(): Promise<boolean> {
  const { token, logout } = useAuthStore.getState()
  if (!isTokenExpired(token)) return true

  const renewed = await refreshAccessToken()
  if (renewed) return true

  logout()
  return false
}