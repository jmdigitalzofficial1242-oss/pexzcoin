import { Slot } from "expo-router";
import { Platform, View } from "react-native";
import { Poppins_300Light, useFonts } from "@expo-google-fonts/poppins";
import { Inter_400Regular, Inter_300Light } from "@expo-google-fonts/inter";
import Head from "expo-router/head";

import { GlobalProvider } from "../context/GlobalContext";

export default function HomeLayout() {
  const [loaded, error] = useFonts({
    Poppins_300Light,
    Inter_400Regular,
    Inter_300Light,
  });

  if (!loaded && !error) return null;

  return (
    <GlobalProvider>
      <View style={{ flex: 1, backgroundColor: "#0a0a0a" }}>
        {Platform.OS === "web" && (
          <Head>
            <title>Pexcoin</title>
          </Head>
        )}
        <Slot />
      </View>
    </GlobalProvider>
  );
}

