import { View, StyleSheet } from "react-native";
import { Button, Text } from "react-native-paper";

import { products } from "../data/products";

export default function ProductDetailsScreen({ route, navigation }) {
  const { productId } = route.params;

  const product = products.find((item) => item.id === productId);

  if (!product) {
    return <Text>Product not found</Text>;
  }

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium">{product.name}</Text>
      <Text variant="titleMedium">₹{product.price}</Text>

      <Button mode="contained" onPress={() => navigation.goBack()}>
        Go Back
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 20,
  },
});
