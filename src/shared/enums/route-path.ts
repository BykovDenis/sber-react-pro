const RoutePath = {
  PROFILE: '/profile',
  TASKS: 'task',
  LOGIN: '/login',
  LOGOUT: '/logout',
  PUBLIC: '/public',
  ROOT: '/'
} as const;

export type RoutePath = typeof RoutePath[keyof typeof RoutePath];

export default RoutePath;