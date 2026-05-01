import { Tabs } from "expo-router";
import { View, Text, StyleSheet } from "react-native";
import { Home, PieChart, Repeat, User } from "lucide-react-native";

const TabIcon = ({ icon: Icon, color, name, focused }: any) => {
  return (
    <View style={styles.iconContainer}>
      <Icon color={color} size={24} />
      <Text
        style={[
          styles.iconText,
          { color: color, fontWeight: focused ? "600" : "400" },
        ]}
      >
        {name}
      </Text>
    </View>
  );
};

const TabsLayout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarActiveTintColor: "#F0B90B",
        tabBarInactiveTintColor: "#CDCDE0",
        tabBarStyle: {
          backgroundColor: "#0a0a0a",
          borderTopWidth: 1,
          borderTopColor: "#232533",
          height: 84,
        },
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              icon={Home}
              color={color}
              name="Home"
              focused={focused}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="portfolio"
        options={{
          title: "Portfolio",
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              icon={PieChart}
              color={color}
              name="Portfolio"
              focused={focused}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="trade"
        options={{
          title: "Trade",
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              icon={Repeat}
              color={color}
              name="Trade"
              focused={focused}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              icon={User}
              color={color}
              name="Profile"
              focused={focused}
            />
          ),
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;

const styles = StyleSheet.create({
  iconContainer: {
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  iconText: {
    fontSize: 12,
  },
});
