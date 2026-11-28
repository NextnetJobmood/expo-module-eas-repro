import { requireOptionalNativeModule } from 'expo';

const Native = requireOptionalNativeModule('MatchActivity');

export function isLoaded(): boolean {
  return !!Native;
}

export function hello(): string | null {
  try {
    return (Native?.hello() as string) ?? null;
  } catch {
    return null;
  }
}
