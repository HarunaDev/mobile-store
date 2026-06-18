import { Href, useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { useAppSelector } from "../redux/hooks";

export function AuthGuard({
  children,
  redirectTo,
}: {
  children: React.ReactNode;
  redirectTo: Href;
}) {
  const user = useAppSelector((state) => state.app.user);
  const router = useRouter();

  useEffect(() => {
    if (!user) {
        router.replace(redirectTo);
      }
  }, [user, redirectTo, router]);

  if (!user) {
    return (
      <View className="flex-1 justify-center items-center bg-[#0B0F2A]">
        <ActivityIndicator size="large" color="#8B5CF6" />
      </View>
    );
  }
  
  return <>{children}</>;
}

export function GuestGuard({
  children,
  redirectTo,
}: {
  children: React.ReactNode;
  redirectTo: Href;
}) {
  const user = useAppSelector((state) => state.app.user);
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.replace(redirectTo);
    }
  }, [user, redirectTo, router]);

  if (user) {
    return (
      <View className="flex-1 justify-center items-center bg-[#0B0F2A]">
        <ActivityIndicator size="large" color="#8B5CF6" />
      </View>
    );
  }

  return <>{children}</>
}
