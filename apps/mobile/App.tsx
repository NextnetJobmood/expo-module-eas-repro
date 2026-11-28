import { StatusBar } from 'expo-status-bar';
import { Text, View, StyleSheet } from 'react-native';
import { isLoaded, hello } from 'match-activity';

// Inspect the native modules actually compiled into the binary.
const mods =
  (globalThis as unknown as { expo?: { modules?: Record<string, unknown> } }).expo?.modules ?? {};
const keys = Object.keys(mods);
const MA = keys.includes('MatchActivity');

export default function App() {
  const line = `MA(key)=${MA}  isLoaded=${isLoaded()}  hello=${hello() ?? 'null'}  n=${keys.length}`;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Custom Expo module on EAS</Text>
      <Text style={styles.mono}>{line}</Text>
      <Text style={styles.note}>
        Expected: MA(key)=true. Bug (EAS, pnpm monorepo): MA(key)=false while the module is installed
        and resolved by autolinking. Locally it is true.
      </Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111', alignItems: 'center', justifyContent: 'center', padding: 24, gap: 16 },
  title: { color: '#fff', fontSize: 18, fontWeight: '700' },
  mono: { color: '#22C55E', fontSize: 14, fontVariant: ['tabular-nums'] },
  note: { color: '#aaa', fontSize: 12, textAlign: 'center' },
});
