// import { PRODUCTS } from "@/assets/products";
import { useGetProductsQuery } from "@/redux/slices/productApiSlice";
import { FlatList, StyleSheet, View, ActivityIndicator } from "react-native";
import ProductListItem from "../components/product-list-item";
import ListHeader from "../components/list-header";

const Home = () => {
  const {
    data: products = [],
    isLoading,
  } = useGetProductsQuery();

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-100 pt-10">
      <FlatList
        data={products}
        renderItem={({ item }) => ( <ProductListItem product={item}/> )}
        keyExtractor={(item) => item?.id.toString()}
        numColumns={2}
        ListHeaderComponent={<ListHeader />}
        style={{ paddingHorizontal: 10, paddingVertical: 5 }}
      />
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({});
