import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, ScrollView, RefreshControl, StyleSheet, TouchableOpacity } from "react-native";
import { Bell, Eye, EyeOff, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react-native";
import { router } from "expo-router";

import { useGlobalContext } from "../../context/GlobalContext";

import { useCryptoData } from "../../hooks/useCryptoData";
import { Image } from "react-native";

const Dashboard = () => {
  const { user } = useGlobalContext();
  const { coins, loading, refresh } = useCryptoData();
  const [showBalance, setShowBalance] = useState(true);

  const onRefresh = async () => {
    await refresh();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={onRefresh} tintColor="#F0B90B" />
        }
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeText}>Welcome back,</Text>
            <Text style={styles.usernameText}>{user?.name || "User"}</Text>
          </View>
          <TouchableOpacity style={styles.iconButton}>
            <Bell size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.balanceCard}>
          <View style={styles.balanceHeader}>
            <Text style={styles.balanceTitle}>Total Balance</Text>
            <TouchableOpacity onPress={() => setShowBalance(!showBalance)}>
              {showBalance ? (
                <Eye size={20} color="#CDCDE0" />
              ) : (
                <EyeOff size={20} color="#CDCDE0" />
              )}
            </TouchableOpacity>
          </View>
          <Text style={styles.balanceValue}>
            {showBalance ? "$12,450.80" : "****"}
          </Text>
          <View style={styles.balanceTrend}>
            <TrendingUp size={16} color="#0ecb81" />
            <Text style={styles.trendText}>+$245.30 (2.1%) today</Text>
          </View>
        </View>

        <View style={styles.actionGrid}>
          {[
            { name: "Deposit", path: "/deposit" },
            { name: "Withdraw", path: "/withdraw" },
            { name: "Transfer", path: "/transfer" },
            { name: "Earn", path: "/earn" }
          ].map((action) => (
            <TouchableOpacity 
              key={action.name} 
              style={styles.actionItem}
              onPress={() => router.push(action.path)}
            >
              <View style={styles.actionIconPlaceholder} />
              <Text style={styles.actionText}>{action.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.marketSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Market Trends</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          {coins.map((coin) => {
            const isPositive = coin.price_change_percentage_24h >= 0;
            return (
              <View key={coin.id} style={styles.coinItem}>
                <View style={styles.coinInfo}>
                  {coin.image ? (
                    <Image source={{ uri: coin.image }} style={styles.coinIcon} />
                  ) : (
                    <View style={styles.coinIconPlaceholder} />
                  )}
                  <View>
                    <Text style={styles.coinName}>{coin.name}</Text>
                    <Text style={styles.coinSymbol}>{coin.symbol.toUpperCase()}</Text>
                  </View>
                </View>
                <View style={styles.coinPriceInfo}>
                  <Text style={styles.coinPrice}>
                    ${coin.current_price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </Text>
                  <View style={styles.changeBadge}>
                    {isPositive ? (
                      <ArrowUpRight size={14} color="#0ecb81" />
                    ) : (
                      <ArrowDownRight size={14} color="#f6465d" />
                    )}
                    <Text style={[
                      styles.coinChange,
                      { color: isPositive ? "#0ecb81" : "#f6465d" }
                    ]}>
                      {coin.price_change_percentage_24h.toFixed(2)}%
                    </Text>
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};


export default Dashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0a0a",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  welcomeText: {
    fontSize: 16,
    color: "#CDCDE0",
  },
  usernameText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  iconButton: {
    padding: 10,
    backgroundColor: "#1e1e1e",
    borderRadius: 12,
  },
  balanceCard: {
    backgroundColor: "#1e1e1e",
    marginHorizontal: 24,
    padding: 24,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#232533",
  },
  balanceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  balanceTitle: {
    fontSize: 16,
    color: "#CDCDE0",
  },
  balanceValue: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  balanceTrend: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  trendText: {
    color: "#0ecb81",
    fontSize: 14,
    fontWeight: "600",
  },
  actionGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    marginTop: 24,
  },
  actionItem: {
    alignItems: "center",
    gap: 8,
  },
  actionIconPlaceholder: {
    width: 56,
    height: 56,
    backgroundColor: "#1e1e1e",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#232533",
  },
  actionText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "500",
  },
  marketSection: {
    marginTop: 32,
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  seeAllText: {
    color: "#F0B90B",
    fontSize: 14,
    fontWeight: "600",
  },
  coinItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#1e1e1e",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#232533",
  },
  coinInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  coinIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  coinIconPlaceholder: {
    width: 40,
    height: 40,
    backgroundColor: "#2a2a2a",
    borderRadius: 20,
  },
  coinName: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  coinSymbol: {
    color: "#CDCDE0",
    fontSize: 12,
  },
  coinPriceInfo: {
    alignItems: "flex-end",
  },
  coinPrice: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  changeBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    marginTop: 4,
  },
  coinChange: {
    fontSize: 12,
    fontWeight: "600",
  },
});
