export const KoreaaitelApiEnvironment = {
  Default: 'https://api.koreaaitel.com',
} as const;

export type KoreaaitelApiEnvironment =
  (typeof KoreaaitelApiEnvironment)[keyof typeof KoreaaitelApiEnvironment];
