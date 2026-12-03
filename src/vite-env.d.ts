/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Базовый URL бэкенда. Пусто — запросы идут на тот же домен (/api проксируется). */
  readonly VITE_API_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
