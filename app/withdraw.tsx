import { useState, useEffect } from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { ArrowLeft, ChevronDown, ShieldCheck } from "lucide-react-native";

import FormField from "../components/FormField";
import CustomButton from "../components/CustomButton";
import { useGlobalContext } from "../context/GlobalContext";

const Withdraw = () => {
  const { user } = useGlobalContext();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState("USDT");
  const [form, setForm] = useState({
    address: "",
    amount: "",
    network: "TRC20",
  });

  const handleWithdraw = async () => {
    if (!form.address || !form.amount) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    setIsSubmitting(true);
    
    // Logic to send to Node.js backend
    try {
      // Mock API Call
      await new Promise(resolve => setTimeout(resolve, 2000));
      Alert.alert("Success", "Withdrawal request submitted! It will be processed after admin approval.");
      router.back();
    } catch (error: any) {
      Alert.alert("Error", error.message || "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Withdraw Crypto</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.infoBox}>
          <ShieldCheck size={20} color="#F0B90B" />
          <Text style={styles.infoText}>
            Ensure your address is correct. Crypto transfers are irreversible.
          </Text>
        </View>

        <Text style={styles.label}>Select Asset</Text>
        <TouchableOpacity style={styles.assetPicker}>
          <View style={styles.assetInfo}>
            <View style={styles.assetIconPlaceholder} />
            <Text style={styles.assetName}>{selectedAsset}</Text>
          </View>
          <ChevronDown size={20} color="#CDCDE0" />
        </TouchableOpacity>

        <FormField
          title="Recipient Address"
          value={form.address}
          placeholder="Paste wallet address"
          handleChangeText={(e) => setForm({ ...form, address: e })}
          otherStyles={{ marginTop: 20 }}
        />

        <Text style={styles.label}>Network</Text>
        <View style={styles.networkContainer}>
          {["TRC20", "ERC20", "BEP20"].map((net) => (
            <TouchableOpacity 
              key={net} 
              style={[styles.networkBadge, form.network === net && styles.networkBadgeActive]}
              onPress={() => setForm({ ...form, network: net })}
            >
              <Text style={[styles.networkText, form.network === net && styles.networkTextActive]}>{net}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <FormField
          title="Amount"
          value={form.amount}
          placeholder="Min 10.00"
          handleChangeText={(e) => setForm({ ...form, amount: e })}
          otherStyles={{ marginTop: 20 }}
          keyboardType="numeric"
        />

        <View style={styles.balanceInfo}>
          <Text style={styles.balanceText}>Available: 1,240.50 USDT</Text>
          <TouchableOpacity onPress={() => setForm({ ...form, amount: "1240.50" })}>
            <Text style={styles.maxText}>MAX</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.feeContainer}>
          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>Network Fee</Text>
            <Text style={styles.feeValue}>1.00 USDT</Text>
          </View>
          <View style={[styles.feeRow, { marginTop: 8 }]}>
            <Text style={styles.feeLabel}>You will receive</Text>
            <Text style={styles.receiveValue}>
              {form.amount ? (parseFloat(form.amount) - 1).toFixed(2) : "0.00"} USDT
            </Text>
          </View>
        </View>

        <CustomButton
          title="Withdraw Now"
          handlePress={handleWithdraw}
          containerStyles={{ marginTop: 40 }}
          isLoading={isSubmitting}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Withdraw;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0a0a",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#1e1e1e",
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  scrollContent: {
    padding: 20,
  },
  infoBox: {
    flexDirection: "row",
    backgroundColor: "#1e1b0a",
    padding: 12,
    borderRadius: 8,
    gap: 12,
    alignItems: "center",
  },
  infoText: {
    color: "#F0B90B",
    fontSize: 12,
    flex: 1,
  },
  label: {
    color: "#CDCDE0",
    fontSize: 16,
    fontWeight: "500",
    marginTop: 24,
    marginBottom: 12,
  },
  assetPicker: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#1e1e1e",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#232533",
  },
  assetInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  assetIconPlaceholder: {
    width: 24,
    height: 24,
    backgroundColor: "#2a2a2a",
    borderRadius: 12,
  },
  assetName: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  networkContainer: {
    flexDirection: "row",
    gap: 12,
  },
  networkBadge: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: "#1e1e1e",
    borderWidth: 1,
    borderColor: "#232533",
  },
  networkBadgeActive: {
    borderColor: "#F0B90B",
    backgroundColor: "#1e1b0a",
  },
  networkText: {
    color: "#7B7B8B",
    fontWeight: "600",
  },
  networkTextActive: {
    color: "#F0B90B",
  },
  balanceInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  balanceText: {
    color: "#7B7B8B",
    fontSize: 12,
  },
  maxText: {
    color: "#F0B90B",
    fontSize: 12,
    fontWeight: "bold",
  },
  feeContainer: {
    marginTop: 32,
    padding: 16,
    backgroundColor: "#161622",
    borderRadius: 12,
  },
  feeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  feeLabel: {
    color: "#7B7B8B",
    fontSize: 14,
  },
  feeValue: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "500",
  },
  receiveValue: {
    color: "#F0B90B",
    fontSize: 18,
    fontWeight: "bold",
  },
});
