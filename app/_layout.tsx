// import AuthProvider from "@/providers/auth-provider";
import "./globals.css"
import { Stack } from "expo-router";
import { ToastProvider } from 'react-native-toast-notifications';
import { Provider } from "react-redux";
import { store } from "@/redux/store";

export default function RootLayout() {
  return (
    <Provider store={store}>
      <ToastProvider>
      <Stack>
        <Stack.Screen name="(shop)" options={{ headerShown: false, title: "Shop" }}/>
        <Stack.Screen name="categories" options={{ headerShown: false, title: "Categories" }}/>
        <Stack.Screen name="product" options={{ headerShown: false, title: "Product" }}/>
        <Stack.Screen name="cart" options={{ presentation: 'modal', headerShown: true, title: "Shopping Cart" }}/>
        <Stack.Screen name="auth" options={{ headerShown: false }}/>
    </Stack>
      </ToastProvider>
    </Provider>
  )
}