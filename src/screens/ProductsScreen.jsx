import { useRef, useState } from "react";
import { Alert, FlatList, StyleSheet, View } from "react-native";
import { ActivityIndicator, Text } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

import ProductCard from "../components/molecules/ProductCard";
import { products } from "../data/products";

const PAGE_SIZE = 10;

export default function ProductsScreen({ navigation }) {
  const [visibleProducts, setVisibleProducts] = useState(
    products.slice(0, PAGE_SIZE),
  );
  const [loading, setLoading] = useState(false);
  const loadingRef = useRef(false);

  const hasMore = visibleProducts.length < products.length;

  const loadMore = () => {
    if (loadingRef.current || !hasMore) return;

    loadingRef.current = true;
    setLoading(true);

    setTimeout(() => {
      setVisibleProducts((previous) => [
        ...previous,
        ...products.slice(previous.length, previous.length + PAGE_SIZE),
      ]);

      loadingRef.current = false;
      setLoading(false);
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <Text>
        Loaded: {visibleProducts.length} / {products.length}
      </Text>

      <FlatList
        data={visibleProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <ProductCard
              name={item.name}
              price={item.price}
              onPress={() =>
                navigation.navigate("ProductDetails", {
                  productId: item.id,
                })
              }
              onAddToCart={() => Alert.alert(`${item.name} added!`)}
            />
          </View>
        )}
        onEndReached={loadMore}
        onEndReachedThreshold={0.3}
        ListFooterComponent={
          loading ? (
            <ActivityIndicator style={styles.footer} />
          ) : !hasMore ? (
            <Text style={styles.footer}>All products loaded</Text>
          ) : null
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, gap: 12 },
  row: { gap: 12, marginBottom: 12 },
  item: { flex: 1, minWidth: 0 },
  footer: { padding: 20, textAlign: "center" },
});
