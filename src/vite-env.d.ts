/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly REACT_APP_API_ENDPOINT?: string;
  readonly REACT_APP_SHODAN_API_KEY?: string;
  readonly REACT_APP_WHO_API_KEY?: string;
  readonly REACT_APP_DISABLE_ERROR_LOGGING?: string;
  readonly REACT_APP_SENTRY_DSN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
