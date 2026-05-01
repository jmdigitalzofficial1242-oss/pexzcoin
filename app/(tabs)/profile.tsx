import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LogOut, User as UserIcon, Settings, Shield, HelpCircle } from "lucide-react-native";
import { account } from "../../lib/appwrite";
import { useGlobalContext } from "../../context/GlobalContext";
import { router } from "expo-router";

const Profile = () => {
  const { user, setUser, setIsLoggedIn } = useGlobalContext();

  const handleLogout = async () => {
    try {
      await account.deleteSession("current");
      setUser(null);
      setIsLoggedIn(false);
      router.replace("/sign-in");
    } catch (error: any) {
      Alert.alert("Error", error.message);
    }
  };

  const ProfileItem = ({ icon: Icon, title, color = "#FFFFFF" }: any) => (
    <TouchableOpacity style={styles.item}>
      <View style={styles.itemLeft}>
        <Icon size={24} color={color} />
        <Text style={[styles.itemText, { color }]}>{title}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarPlaceholder}>
          <UserIcon size={40} color="#0a0a0a" />
        </View>
        <Text style={styles.name}>{user?.name}</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <View style={styles.menu}>
        <ProfileItem icon={UserIcon} title="Personal Information" />
        <ProfileItem icon={Shield} title="Security & Privacy" />
        <ProfileItem icon={Settings} title="App Settings" />
        <ProfileItem icon={HelpCircle} title="Help Center" />
        <View style={styles.separator} />
        <TouchableOpacity style={styles.item} onPress={handleLogout}>
          <View style={styles.itemLeft}>
            <LogOut size={24} color="#f6465d" />
            <Text style={[styles.itemText, { color: "#f6465d" }]}>Logout</Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0a0a0a" },
  header: { alignItems: "center", marginTop: 40, marginBottom: 40 },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    backgroundColor: "#F0B90B",
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  name: { color: "#FFFFFF", fontSize: 24, fontWeight: "bold" },
  email: { color: "#CDCDE0", fontSize: 16, marginTop: 4 },
  menu: { paddingHorizontal: 24 },
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#232533",
  },
  itemLeft: { flexDirection: "row", alignItems: "center", gap: 16 },
  itemText: { fontSize: 16, fontWeight: "500" },
  separator: { height: 24 },
});
