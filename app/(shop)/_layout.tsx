// import { Redirect, Tabs } from "expo-router";
// import { ActivityIndicator, StyleSheet } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { FontAwesome } from '@expo/vector-icons';
// import { useAuth } from "@/providers/auth-provider";

// function TabBarIcon(props: {
//   name: React.ComponentProps<typeof FontAwesome >['name'];
//   color: string;
// }){
//   return <FontAwesome size={24} {...props} style={{ color: '#1BC464' }}/>
// }

// export default function TabsLayout() {
//   const { session, mounting } = useAuth();

//   if (mounting) return <ActivityIndicator />;
//   if (!session) return <Redirect href='auth'/>
//   return (
//     <SafeAreaView edges={['top']} style={styles.safeArea}>
//       <Tabs screenOptions={{
//         tabBarActiveTintColor: '#1BC464',
//         tabBarInactiveTintColor: 'gray',
//         tabBarLabelStyle: { fontSize: 16 },
//         tabBarStyle: {
//             borderTopLeftRadius: 20,
//             borderTopRightRadius: 20,
//             paddingTop: 10,
//         },
//         headerShown: false,
//       }}>
//         <Tabs.Screen name="index" options={{ 
//           title: 'Home',
//           tabBarIcon(props) {
//             return <TabBarIcon {...props} name="home" />;
//           },
//          }} />
//         <Tabs.Screen name="orders" options={{
//           title: 'Orders',
//           tabBarIcon(props) {
//             return <TabBarIcon {...props} name="book" />;
//           },
//         }} />
//       </Tabs>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//     safeArea: {
//         flex: 1,
//     }
// });

import { Redirect, Tabs } from "expo-router";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { FontAwesome } from "@expo/vector-icons";
import { useAppSelector } from "@/redux/hooks";

function TabBarIcon(props: {
  name: React.ComponentProps<typeof FontAwesome>["name"];
  color: string;
}) {
  return <FontAwesome size={24} {...props} style={{ color: "#1BC464" }} />;
}

export default function TabsLayout() {
  const user = useAppSelector((state) => state.app.user);

  if (!user) return <Redirect href="/auth" />;

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: "#1BC464",
          tabBarInactiveTintColor: "gray",
          tabBarLabelStyle: { fontSize: 16 },
          tabBarStyle: {
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            paddingTop: 10,
          },
          headerShown: false,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon(props) {
              return <TabBarIcon {...props} name="home" />;
            },
          }}
        />
        <Tabs.Screen
          name="orders"
          options={{
            title: "Orders",
            tabBarIcon(props) {
              return <TabBarIcon {...props} name="book" />;
            },
          }}
        />
      </Tabs>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
});