import { View, Text, TextInput } from "react-native";

interface AuthInputProps {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  onBlur: () => void;
  error?: string;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address";
  autoCapitalize?: "none" | "sentences";
}

export default function AuthInput({
  placeholder,
  value,
  onChangeText,
  onBlur,
  error,
  secureTextEntry = false,
  keyboardType = "default",
  autoCapitalize = "none",
}: AuthInputProps) {
  return (
    <View className="mb-4">
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        onBlur={onBlur}
        secureTextEntry={secureTextEntry}
        placeholderTextColor="#9ca3af"
        autoCapitalize={autoCapitalize}
        keyboardType={keyboardType}
        className="rounded-2xl border border-white/20 bg-white/15 px-4 py-4 text-white"
      />
      {error && (
        <Text className="mt-1 text-sm text-red-400">{error}</Text>
      )}
    </View>
  );
}