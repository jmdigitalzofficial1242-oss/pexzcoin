import { useState } from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronDown, ArrowUpDown } from "lucide-react-native";

import CustomButton from "../../components/CustomButton";

const Trade = () => {
  const [activeTab, setActiveTab] = useState("Buy");
  const [amount, setAmount] = useState("");
  const [selectedCoin, setSelectedCoin] = useState({ symbol: "BTC", price: 64231.50 });

  const totalValue = amount ? (parseFloat(amount) * selectedCoin.price).toFixed(2) : "0.00";

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Trade</Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === "Buy" && styles.buyTabActive]}
          onPress={() => setActiveTab("Buy")}
        >
          <Text style={[styles.tabText, activeTab === "Buy" && styles.buyTabTextActive]}>Buy</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === "Sell" && styles.sellTabActive]}
          onPress={() => setActiveTab("Sell")}
        >
          <Text style={[styles.tabText, activeTab === "Sell" && styles.sellTabTextActive]}>Sell</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.tradeBox}>
          <View style={styles.inputHeader}>
            <Text style={styles.inputLabel}>I want to {activeTab.toLowerCase()}</Text>
            <TouchableOpacity style={styles.coinSelector}>
              <View style={styles.coinIconPlaceholder} />
              <Text style={styles.coinSymbol}>{selectedCoin.symbol}</Text>
              <ChevronDown size={16} color="#CDCDE0" />
            </TouchableOpacity>
          </View>

          <View style={styles.amountContainer}>
            <TextInput
              style={styles.amountInput}
              value={amount}
              onChangeText={setAmount}
              placeholder="0.00"
              placeholderTextColor="#7B7B8B"
              keyboardType="numeric"
            />
            <Text style={styles.currencyLabel}>{selectedCoin.symbol}</Text>
          </View>

          <View style={styles.divider}>
             <View style={styles.dividerLine} />
             <TouchableOpacity style={styles.swapButton}>
                <ArrowUpDown size={20} color="#F0B90B" />
             </TouchableOpacity>
             <View style={styles.dividerLine} />
          </View>

          <View style={styles.resultContainer}>
            <Text style={styles.resultLabel}>Estimated Total</Text>
            <Text style={styles.resultValue}>${totalValue} USDT</Text>
          </View>
        </View>

        <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Market Price</Text>
              <Text style={styles.infoValue}>1 {selectedCoin.symbol} = ${selectedCoin.price.toLocaleString()}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Available Balance</Text>
              <Text style={styles.infoValue}>1,240.50 USDT</Text>
            </View>
        </View>

        <CustomButton
          title={`${activeTab} ${selectedCoin.symbol}`}
          handlePress={() => {}}
          containerStyles={{ 
            marginTop: 40,
            backgroundColor: activeTab === "Buy" ? "#0ecb81" : "#f6465d"
          }}
          textStyles={{ color: "#FFFFFF" }}
        />

        <View style={styles.marketStats}>
          <Text style={styles.statsTitle}>Market Stats</Text>
          <View style={styles.statsRow}>
            <Text style={styles.statLabel}>24h High</Text>
            <Text style={styles.statValue}>$65,120.00</Text>
          </View>
          <View style={styles.statsRow}>
            <Text style={styles.statLabel}>24h Low</Text>
            <Text style={styles.statValue}>$63,890.00</Text>
          </View>
          <View style={styles.statsRow}>
            <Text style={styles.statLabel}>Volume (24h)</Text>
            <Text style={styles.statValue}>2.4B</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Trade;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0a0a",
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  tabContainer: {
    flexDirection: "row",
    paddingHorizontal: 24,
    gap: 12,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 12,
    backgroundColor: "#1e1e1e",
  },
  buyTabActive: {
    backgroundColor: "rgba(14, 203, 129, 0.15)",
    borderWidth: 1,
    borderColor: "#0ecb81",
  },
  sellTabActive: {
    backgroundColor: "rgba(246, 70, 93, 0.15)",
    borderWidth: 1,
    borderColor: "#f6465d",
  },
  tabText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#7B7B8B",
  },
  buyTabTextActive: {
    color: "#0ecb81",
  },
  sellTabTextActive: {
    color: "#f6465d",
  },
  content: {
    paddingHorizontal: 24,
  },
  tradeBox: {
    backgroundColor: "#1e1e1e",
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: "#232533",
  },
  inputHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  inputLabel: {
    color: "#CDCDE0",
    fontSize: 14,
  },
  coinSelector: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#2a2a2a",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  coinIconPlaceholder: {
    width: 20,
    height: 20,
    backgroundColor: "#F0B90B",
    borderRadius: 10,
  },
  coinSymbol: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  amountContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginTop: 20,
    gap: 12,
  },
  amountInput: {
    flex: 1,
    fontSize: 48,
    fontWeight: "bold",
    color: "#FFFFFF",
    padding: 0,
  },
  currencyLabel: {
    fontSize: 20,
    color: "#7B7B8B",
    fontWeight: "bold",
    marginBottom: 10,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#232533",
  },
  swapButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#2a2a2a",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 12,
  },
  resultContainer: {
    marginTop: 10,
  },
  resultLabel: {
    color: "#7B7B8B",
    fontSize: 14,
  },
  resultValue: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 4,
  },
  infoGrid: {
    marginTop: 24,
    gap: 12,
  },
  infoItem: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  infoLabel: {
    color: "#7B7B8B",
    fontSize: 14,
  },
  infoValue: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "500",
  },
  marketStats: {
    marginTop: 40,
    paddingBottom: 40,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  statLabel: {
    color: "#7B7B8B",
  },
  statValue: {
    color: "#FFFFFF",
    fontWeight: "500",
  },
});
