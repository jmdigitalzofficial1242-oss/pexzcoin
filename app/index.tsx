import {
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Header } from "@/components/Header";
import { useMemo, useRef, useState, useEffect } from "react";
import { Card } from "@/components/Card";
import { fontStyles } from "@/styles/font";
import { IconArrowSmRight } from "@/assets/images/IconArrowSmRight";
import { Code } from "@/components/Code";
import { Logs } from "@/components/Logs";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Log } from "@/types/log";
import { AppwriteException, Client } from "appwrite";

const client = new Client()
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID ?? "")
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT ?? "");

// prevent ssr issues
function ClientOnlyBottomSheet({ children, ...props }: any) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }

  return <BottomSheet {...props}>{children}</BottomSheet>;
}

function ClientOnlyGestureHandler({ children }: { children: React.ReactNode }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return <>{children}</>;
  }

  return <GestureHandlerRootView>{children}</GestureHandlerRootView>;
}

import { Redirect } from "expo-router";
import { useGlobalContext } from "../context/GlobalContext";
import { ActivityIndicator, View } from "react-native";

export default function Index() {
  const { isLoading, isLoggedIn } = useGlobalContext();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0a0a0a" }}>
        <ActivityIndicator size="large" color="#F0B90B" />
      </View>
    );
  }

  if (!isLoggedIn) return <Redirect href="/sign-in" />;

  return <Redirect href="/dashboard" />;
}


const styles = StyleSheet.create({
  bottomSheet: {
    borderTopWidth: 1,
    minHeight: Platform.OS === "android" ? 50 : 70,
    flex: 1,
    borderColor: "#EDEDF0",
  },
  cardContainer: {
    paddingInline: 20,
    display: "flex",
    flexDirection: Dimensions.get("window").width < 1024 ? "column" : "row",
    justifyContent: "center",
    gap: 28,
  },
  scrollview: {
    height: 200,
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  editDescription: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-start",
  },
});