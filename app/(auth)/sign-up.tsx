import { useState } from "react";
import { Link, router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, ScrollView, Dimensions, Alert, StyleSheet } from "react-native";
import { BarChart2 } from "lucide-react-native";

import { account, ID } from "../../lib/appwrite";
import FormField from "../../components/FormField";
import CustomButton from "../../components/CustomButton";
import { useGlobalContext } from "../../context/GlobalContext";

const SignUp = () => {
  const { setUser, setIsLoggedIn } = useGlobalContext();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const submit = async () => {
    if (form.username === "" || form.email === "" || form.password === "") {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    setIsSubmitting(true);

    try {
      await account.create(ID.unique(), form.email, form.password, form.username);
      await account.createEmailPasswordSession(form.email, form.password);
      
      const result = await account.get();
      setUser({
        $id: result.$id,
        email: result.email,
        name: result.name,
      });
      setIsLoggedIn(true);

      router.replace("/dashboard");
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View
          style={[
            styles.innerContainer,
            { minHeight: Dimensions.get("window").height - 100 },
          ]}
        >
          <View style={styles.header}>
            <BarChart2 size={40} color="#F0B90B" />
            <Text style={styles.brandText}>PEXCOIN</Text>
          </View>

          <Text style={styles.title}>Sign up to Pexcoin</Text>

          <FormField
            title="Username"
            value={form.username}
            handleChangeText={(e) => setForm({ ...form, username: e })}
            otherStyles={{ marginTop: 28 }}
          />

          <FormField
            title="Email"
            value={form.email}
            handleChangeText={(e) => setForm({ ...form, email: e })}
            otherStyles={{ marginTop: 28 }}
            keyboardType="email-address"
          />

          <FormField
            title="Password"
            value={form.password}
            handleChangeText={(e) => setForm({ ...form, password: e })}
            otherStyles={{ marginTop: 28 }}
          />

          <CustomButton
            title="Sign Up"
            handlePress={submit}
            containerStyles={{ marginTop: 28 }}
            isLoading={isSubmitting}
          />

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Have an account already?
            </Text>
            <Link
              href="/sign-in"
              style={styles.link}
            >
              Signin
            </Link>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0a0a",
  },
  innerContainer: {
    width: "100%",
    justifyContent: "center",
    paddingHorizontal: 24,
    marginVertical: 24,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  brandText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#F0B90B",
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: "#FFFFFF",
    marginTop: 40,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    paddingTop: 20,
    gap: 8,
  },
  footerText: {
    fontSize: 16,
    color: "#CDCDE0",
  },
  link: {
    fontSize: 16,
    fontWeight: "600",
    color: "#F0B90B",
  },
});
