import {
  View,
  Text,
  ImageBackground,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { useRouter } from "expo-router";
// import { supabase } from "@/lib/supabase";
import { Toast } from "react-native-toast-notifications";
// import { useAuth } from "@/providers/auth-provider";
import * as SecureStore from "expo-secure-store";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setUser } from "@/redux/appSlice";
import { useLoginMutation, useRegisterMutation } from "@/redux/slices/authApiSlice";

// auth scemas
const loginSchema = zod.object({
  email: zod.string().email({ message: "Invalid email address" }),
  password: zod
    .string()
    .min(6, { message: "Password must be at least 6 characters long" }),
});

const registerSchema = zod.object({
  userName: zod.string().min(2, { message: "Username must be at least 2 characters" }),
  email: zod.string().email({ message: "Invalid email address" }),
  password: zod
    .string()
    .min(6, { message: "Password must be at least 6 characters long" }),
});

export default function Auth() {
  // const { session } = useAuth();

  const dispatch = useAppDispatch();
  const router = useRouter();
  const user = useAppSelector((state) => state.app.user);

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

  // redirect if already logged in
  if (user) {
    router.replace("/(shop)");
    return null;
  }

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
      dispatch(setUser({
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
      }));

      Toast.show("Signed in successfully", { type: "success", placement: "top", duration: 1500 });
      router.replace("/(shop)");
    } catch (error) {
      Toast.show("Invalid email or password", { type: "danger", placement: "top", duration: 2000 });
    }
  };

  const handleRegister = async (data: zod.infer<typeof registerSchema>) => {
    try {
      await register(data).unwrap();
      Toast.show("Account created! Please sign in.", { type: "success", placement: "top", duration: 2000 });
    } catch (error) {
      Toast.show("Registration failed. Try again.", { type: "danger", placement: "top", duration: 2000 });
    }
  };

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
          <View className="rounded-3xl bg-white/10 p-6 backdrop-blur-lg">
            {/* Header */}
            <View className="mb-8">
              <Text className="text-4xl font-bold text-white">Welcome</Text>

              <Text className="mt-2 text-base text-gray-300">
                Sign in to continue
              </Text>
            </View>


            {/* Register */}
            <Controller
              control={registerForm.control}
              name="userName"
              render={({
                field: { value, onChange, onBlur },
                fieldState: { error },
              }) => (
                <View className="mb-5">
                  <TextInput
                    placeholder="Username (for sign up)"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    placeholderTextColor="#9ca3af"
                    autoCapitalize="none"
                    // editable={!formState.isSubmitting}
                    className="rounded-2xl border border-white/20 bg-white/15 px-4 py-4 text-white"
                  />

                  {error && (
                    <Text className="mt-2 text-sm text-red-400">
                      {error.message}
                    </Text>
                  )}
                </View>
              )}
            />

            {/* Shared field */}
            <Controller
              control={loginForm.control}
              name="email"
              render={({
                field: { value, onChange, onBlur },
                fieldState: { error },
              }) => (
                <View className="mb-6">
                  <TextInput
                    placeholder="Email"
                    value={value}
                    // onChangeText={onChange}
                    onChangeText={(text) => {
                      onChange(text);
                      registerForm.setValue("email", text);
                    }}
                    onBlur={onBlur}
                    secureTextEntry
                    placeholderTextColor="#9ca3af"
                    autoCapitalize="none"
                    // editable={!formState.isSubmitting}
                    keyboardType="email-address"
                    className="rounded-2xl border border-white/20 bg-white/15 px-4 py-4 text-white"
                  />

                  {error && (
                    <Text className="mt-2 text-sm text-red-400">
                      {error.message}
                    </Text>
                  )}
                </View>
              )}
            />

            {/* Shared field */}
            <Controller
              control={loginForm.control}
              name="password"
              render={({
                field: { value, onChange, onBlur },
                fieldState: { error },
              }) => (
                <View className="mb-6">
                  <TextInput
                    placeholder="Password"
                    value={value}
                    // onChangeText={onChange}
                    onChangeText={(text) => {
                      onChange(text);
                      registerForm.setValue("password", text);
                    }}
                    onBlur={onBlur}
                    secureTextEntry
                    placeholderTextColor="#9ca3af"
                    autoCapitalize="none"
                    // editable={!formState.isSubmitting}
                    className="rounded-2xl border border-white/20 bg-white/15 px-4 py-4 text-white"
                  />

                  {error && (
                    <Text className="mt-2 text-sm text-red-400">
                      {error.message}
                    </Text>
                  )}
                </View>
              )}
            />

            {/* Sign In */}
            <TouchableOpacity
              onPress={loginForm.handleSubmit(handleLogin)}
              disabled={loginForm.formState.isSubmitting}
              className="mb-4 rounded-2xl bg-indigo-500 py-4"
            >
              <Text className="text-center text-base font-semibold text-white">
                Sign In
              </Text>
            </TouchableOpacity>

            {/* Sign Up */}
            <TouchableOpacity
              onPress={registerForm.handleSubmit(handleRegister)}
              disabled={registerForm.formState.isSubmitting}
              className="rounded-2xl border border-white/30 py-4"
            >
              <Text className="text-center text-base font-semibold text-white">
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </View>
    </ImageBackground>
  );
}
