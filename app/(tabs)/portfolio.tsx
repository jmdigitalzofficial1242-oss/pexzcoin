import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const PlaceholderScreen = ({ name }: { name: string }) => (
  <SafeAreaView style={styles.container}>
    <View style={styles.inner}>
      <Text style={styles.text}>{name} Screen</Text>
      <Text style={styles.subtext}>Coming Soon</Text>
    </View>
  </SafeAreaView>
);

export default PlaceholderScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0a0a0a" },
  inner: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { color: "#FFFFFF", fontSize: 24, fontWeight: "bold" },
  subtext: { color: "#CDCDE0", fontSize: 16, marginTop: 8 },
});
