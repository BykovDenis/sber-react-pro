export type UserAuthProps = {
  user: string | null,
  setUser: (user: string) => void,
  removeUser?: () => void,
}