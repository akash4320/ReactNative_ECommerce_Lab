export const products = Array.from({ length: 50 }, (_, index) => ({
  id: String(index + 1),
  name: `Product ${index + 1}`,
  price: 1000 + index * 500,
}));
