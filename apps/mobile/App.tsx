import { StatusBar } from 'expo-status-bar';
import { Text, View, ScrollView, StyleSheet } from 'react-native';
import { isLoaded, hello } from 'match-activity';

// The native modules actually compiled into this binary's ExpoModulesProvider.
// On EAS (pnpm monorepo) the local workspace module is MISSING here, even though
// it is installed in node_modules and resolved by `expo-modules-autolinking search`.
const mods =
  (globalThis as unknown as { expo?: { modules?: Record<string, unknown> } }).expo?.modules ?? {};
const keys = Object.keys(mods).sort();
const MA = keys.includes('MatchActivity');

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Custom Expo module on EAS</Text>

      <Text style={[styles.verdict, MA ? styles.ok : styles.bad]}>
        MatchActivity registered: {String(MA)}
      </Text>
      <Text style={styles.mono}>
        isLoaded()={String(isLoaded())}  hello()={hello() ?? 'null'}  totalModules={keys.length}
      </Text>

      <Text style={styles.note}>
        Expected: true (it is true for a local `pod install`). Bug on EAS (pnpm monorepo):
        false — while the module is installed in node_modules and resolved by
        `expo-modules-autolinking search --platform apple`. The list below is every module that
        DID register: MatchActivity is absent, while published Expo modules (ExpoModulesCore, …)
        are present on the same build.
      </Text>

      <ScrollView style={styles.list} contentContainerStyle={{ paddingVertical: 6 }}>
        {keys.map((k) => (
          <Text key={k} style={[styles.key, k === 'MatchActivity' ? styles.keyHit : null]}>
            {k === 'MatchActivity' ? `★ ${k}` : k}
          </Text>
        ))}
      </ScrollView>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111', paddingTop: 72, paddingHorizontal: 20, paddingBottom: 24, gap: 10 },
  title: { color: '#fff', fontSize: 18, fontWeight: '700' },
  verdict: { fontSize: 20, fontWeight: '800', fontVariant: ['tabular-nums'] },
  ok: { color: '#22C55E' },
  bad: { color: '#F87171' },
  mono: { color: '#9CA3AF', fontSize: 13, fontVariant: ['tabular-nums'] },
  note: { color: '#9CA3AF', fontSize: 12, lineHeight: 17 },
  list: { flex: 1, borderWidth: 1, borderColor: '#27272a', borderRadius: 8, paddingHorizontal: 12 },
  key: { color: '#D4D4D8', fontSize: 12.5, fontFamily: 'Courier', paddingVertical: 2 },
  keyHit: { color: '#22C55E', fontWeight: '700' },
});
