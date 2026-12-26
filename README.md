# LionflixApp

Aplicativo React Native (Android) do Lionflix.

## Requisitos

- Node.js >= 18
- pnpm
- Android SDK / JDK 17 (para build Android)

## Configuração

1. Instale as dependências:

```sh
pnpm install
```

2. (Opcional) A URL da API fica em `src/config/env.ts` (`API_BASE`). O padrão já aponta para a API pública:

```ts
export const API_BASE = 'https://lionflix-api.vercel.app/api';
```

> O app consome apenas a API Lionflix (`/api/v1`). Não configure token do TMDB no cliente.

## Desenvolvimento

Inicie o Metro:

```sh
pnpm start
```

Em outro terminal, rode no Android:

```sh
pnpm android
```

## Scripts

- `pnpm start` - inicia o Metro
- `pnpm android` - build/run Android (React Native CLI)
- `pnpm lint` - ESLint
- `pnpm test` - Jest

## Build Android (debug)

```sh
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk
export ANDROID_HOME="$HOME/Android/Sdk"
export ANDROID_SDK_ROOT="$HOME/Android/Sdk"
./android/gradlew -p android app:assembleDebug
```

APK gerado em `android/app/build/outputs/apk/debug/app-debug.apk`.
