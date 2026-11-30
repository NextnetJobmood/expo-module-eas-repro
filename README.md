# Repro: custom Expo module missing from `ExpoModulesProvider` on EAS Build (pnpm monorepo)

A **source-only custom Expo native module** (`packages/match-activity`, iOS/Swift) is **resolved by
autolinking but never registered in the compiled `ExpoModulesProvider`** when built on **EAS Build**,
so `requireNativeModule('MatchActivity')` returns `null` at runtime. The **same project builds correctly
locally** (`pod install` registers the module). No build error either way.

## Structure (pnpm monorepo)

```
pnpm-workspace.yaml            # apps/*, packages/*
packages/match-activity/       # the custom Expo module
  expo-module.config.json      # apple.modules: ["MatchActivityModule"]
  ios/MatchActivityModule.swift  # Module { Name("MatchActivity"); Function("hello"){...} }, imports ActivityKit
  ios/MatchActivity.podspec    # s.name 'MatchActivity', dep ExpoModulesCore, :ios => '16.4'
apps/mobile/                   # tiny Expo SDK 57 app
  App.tsx                      # prints MA(key)=..., isLoaded=..., hello=...
  package.json                 # "match-activity": "workspace:*"
  app.json                     # expo-build-properties ios.deploymentTarget 16.4
```

## Reproduce

```bash
pnpm install
cd apps/mobile

# ❌ EAS build (the bug): install the .ipa, open the app
eas build --platform ios --profile repro
# App shows:  MatchActivity registered: false   (isLoaded()=false  hello()=null)
#   + the on-screen list of registered modules does NOT contain MatchActivity,
#     while published Expo modules (ExpoModulesCore, …) ARE present.
# => module absent from ExpoModulesProvider at runtime.

# ✅ Local build (works): the module IS registered
npx expo prebuild -p ios
cd ios && pod install
grep MatchActivityModule "Pods/Target Support Files/Pods-<AppName>/ExpoModulesProvider.swift"
# => `internal import MatchActivity` and `(module: MatchActivityModule.self, name: nil)` are present
```

## Expected vs actual

- **Expected:** `MA(key)=true` / `isLoaded=true` on EAS, same as locally.
- **Actual (EAS, pnpm monorepo):** `MA(key)=false` while the module is installed (`node_modules/match-activity`
  exists) and resolved (`expo-modules-autolinking search --platform apple` finds it).

## Ruled out

- Not precompiled modules: `expo-build-properties` `ios.buildReactNativeFromSource: true` (all-source build)
  still gives `MA=false`; `EXPO_USE_PRECOMPILED_MODULES: "0"` in the build profile `env` also didn't help.
- Not a deployment-target mismatch: app target and module podspec are both `16.4`.
- Not upload/gitignore: `git archive HEAD packages/match-activity` includes `ios/*.swift` + `.podspec`.
- Same result whether the module is a local `modules/` dir, a `file:` dependency, or a `packages/*`
  workspace package.

A published-npm-package Expo module (`ExtensionStorage` from `@bacons/apple-targets`) registers fine on
the same EAS build, so generic autolinking works — only the local/workspace module is dropped.
