import { View, Text, Image, Pressable } from "react-native";
import { Product } from "@/redux/slices/productApiSlice";
import { Link } from "expo-router";

export default function ProductListItem({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`} asChild>
      <Pressable className="flex-1 m-2 bg-white rounded-xl shadow p-3">
        {/* <View className="flex-1 m-2 bg-white rounded-xl shadow p-3"> */}
          {product.imageUrl ? (
            <Image
              source={{ uri: product.imageUrl }}
              className="w-full h-40 rounded-lg"
              resizeMode="cover"
            />
          ) : (
            <View className="w-full h-40 rounded-lg bg-gray-200 items-center justify-center">
              <Text className="text-gray-500">No image</Text>
            </View>
          )}

          <View className="mt-2">
            <Text className="text-base font-semibold">{product?.name}</Text>
            <Text className="text-lg font-bold mt-1">
              ${product?.price.toFixed(2) ?? "0.00"}
            </Text>
          </View>
        {/* </View> */}
      </Pressable>
    </Link>
  );
}
