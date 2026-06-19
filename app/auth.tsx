import {
  View,
  Text,
  ImageBackground,
  // TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Redirect, useRouter } from "expo-router";
// import { supabase } from "@/lib/supabase";
import { Toast } from "react-native-toast-notifications";
// import { useAuth } from "@/providers/auth-provider";
import * as SecureStore from "expo-secure-store";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setUser } from "@/redux/appSlice";
import {
  useLoginMutation,
  useRegisterMutation,
} from "@/redux/slices/authApiSlice";
import AuthInput from "@/components/AuthInput";
import { useState } from "react";

// auth scemas
const loginSchema = zod.object({
  email: zod.string().email({ message: "Invalid email address" }),
  password: zod
    .string()
    .min(6, { message: "Password must be at least 6 characters long" }),
});

const registerSchema = zod.object({
  userName: zod
    .string()
    .min(2, { message: "Username must be at least 2 characters" }),
  email: zod.string().email({ message: "Invalid email address" }),
  password: zod
    .string()
    .min(6, { message: "Password must be at least 6 characters long" }),
});

export default function Auth() {
  // const { session } = useAuth();

  const dispatch = useAppDispatch();
  // const router = useRouter();
  const user = useAppSelector((state) => state.app.user);
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const [login] = useLoginMutation();
  const [register] = useRegisterMutation();

  // if (session) return <Redirect href='/' />
  // const { control, handleSubmit, formState } = useForm({
  //   resolver: zodResolver(authSchema),
  //   defaultValues: {
  //     email: "",
  //     password: "",
  //   },
  // });

  const loginForm = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const registerForm = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { userName: "", email: "", password: "" },
  });

  const handleLogin = async (data: zod.infer<typeof loginSchema>) => {
    // const { error } = await supabase.auth.signInWithPassword(data);

    // if (error) {
    //   alert(error.message);
    // } else {
    //   Toast.show('Signed in successfully', {
    //     type: 'success',
    //     placement: 'top',
    //     duration: 1500,
    //   })
    // }

    try {
      const result = await login(data).unwrap();

      // store refresh token securely on device
      await SecureStore.setItemAsync("refreshToken", result.refreshToken);

      // store tokens in redux
      dispatch(
        setUser({
          accessToken: result.accessToken,
          refreshToken: result.refreshToken,
        })
      );

      Toast.show("Signed in successfully", {
        type: "success",
        placement: "top",
        duration: 1500,
      });
      <Redirect href="/(shop)"/>;
    } catch (error) {
      Toast.show("Invalid email or password", {
        type: "danger",
        placement: "top",
        duration: 2000,
      });
    }
  };

  const handleRegister = async (data: zod.infer<typeof registerSchema>) => {
    try {
      await register(data).unwrap();
      Toast.show("Account created! Please sign in.", {
        type: "success",
        placement: "top",
        duration: 2000,
      });
    } catch (error) {
      Toast.show("Registration failed. Try again.", {
        type: "danger",
        placement: "top",
        duration: 2000,
      });
    }
  };

  // redirect if already logged in
  if (user) {
    return <Redirect href="/(shop)" />;
  }

  return (
    <ImageBackground
      source={{
        uri: "https://images.pexels.com/photos/37178225/pexels-photo-37178225/free-photo-of-stylish-mood-board-in-cozy-interior-design-studio.jpeg?auto=compress&cs=tinysrgb&w=600&loading=lazy",
      }}
      resizeMode="cover"
      className="flex-1"
    >
      {/* Dark Overlay */}
      <View className="flex-1 bg-black/60">
        {/* <Stack.Screen options={{ headerShown: false }} /> */}
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1 justify-center px-6"
        >
          <View className="rounded-3xl bg-white/10 p-6 mt-20">
            {/* Header */}
            <Text className="text-4xl font-bold text-white mb-2">
              {activeTab === "login" ? "Welcome back" : "Create account"}
            </Text>
            <Text className="text-base text-gray-300 mb-6">
              {activeTab === "login"
                ? "Sign in to continue"
                : "Sign up to get started"}
            </Text>

            {/* Tab Toggle */}
            <View className="flex-row bg-white/10 rounded-2xl p-1 mb-6">
              <TouchableOpacity
                onPress={() => setActiveTab("login")}
                className={`flex-1 py-2 rounded-xl ${
                  activeTab === "login" ? "bg-indigo-500" : "bg-transparent"
                }`}
              >
                <Text className="text-center text-white font-semibold">
                  Sign In
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setActiveTab("register")}
                className={`flex-1 py-2 rounded-xl ${
                  activeTab === "register" ? "bg-indigo-500" : "bg-transparent"
                }`}
              >
                <Text className="text-center text-white font-semibold">
                  Sign Up
                </Text>
              </TouchableOpacity>
            </View>

            {/* LOGIN FORM */}
            {activeTab === "login" && (
              <View>
                <Controller
                  control={loginForm.control}
                  name="email"
                  render={({
                    field: { value, onChange, onBlur },
                    fieldState: { error },
                  }) => (
                    <AuthInput
                      placeholder="Email"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      error={error?.message}
                      keyboardType="email-address"
                    />
                  )}
                />

                <Controller
                  control={loginForm.control}
                  name="password"
                  render={({
                    field: { value, onChange, onBlur },
                    fieldState: { error },
                  }) => (
                    <AuthInput
                      placeholder="Password"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      error={error?.message}
                      secureTextEntry
                    />
                  )}
                />

                <TouchableOpacity
                  onPress={loginForm.handleSubmit(handleLogin)}
                  disabled={loginForm.formState.isSubmitting}
                  className="mt-2 rounded-2xl bg-indigo-500 py-4"
                >
                  <Text className="text-center text-base font-semibold text-white">
                    Sign In
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            {/* REGISTER FORM */}
            {activeTab === "register" && (
              <View>
                <Controller
                  control={registerForm.control}
                  name="userName"
                  render={({
                    field: { value, onChange, onBlur },
                    fieldState: { error },
                  }) => (
                    <AuthInput
                      placeholder="Username"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      error={error?.message}
                    />
                  )}
                />

                <Controller
                  control={registerForm.control}
                  name="email"
                  render={({
                    field: { value, onChange, onBlur },
                    fieldState: { error },
                  }) => (
                    <AuthInput
                      placeholder="Email"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      error={error?.message}
                      keyboardType="email-address"
                    />
                  )}
                />

                <Controller
                  control={registerForm.control}
                  name="password"
                  render={({
                    field: { value, onChange, onBlur },
                    fieldState: { error },
                  }) => (
                    <AuthInput
                      placeholder="Password"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      error={error?.message}
                      secureTextEntry
                    />
                  )}
                />

                <TouchableOpacity
                  onPress={registerForm.handleSubmit(handleRegister)}
                  disabled={registerForm.formState.isSubmitting}
                  className="mt-2 rounded-2xl bg-indigo-500 py-4"
                >
                  <Text className="text-center text-base font-semibold text-white">
                    Sign Up
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </KeyboardAvoidingView>
      </View>
    </ImageBackground>
  );
}
