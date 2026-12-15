import { Card, Text, Button } from "react-native-paper";

export default function ProductCard({ name, price, onPress, onAddToCart }) {
  return (
    <Card style={{ flex: 1 }} onPress={onPress}>
      <Card.Content>
        <Text variant="titleMedium">{name}</Text>
        <Text>₹{price}</Text>
      </Card.Content>

      <Card.Actions>
        <Button mode="contained" onPress={onAddToCart}>
          Add to Cart
        </Button>
      </Card.Actions>
    </Card>
  );
}
