interface ImportMetaEnv {
  readonly VITE_BE_LINK: string;
  readonly VITE_LOGIN_PAGE: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}