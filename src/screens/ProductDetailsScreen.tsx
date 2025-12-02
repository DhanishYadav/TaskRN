import React, { useContext } from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import Button from "../components/Button";
import { CartContext } from "../context/CartrContext";


export default function ProductDetailsScreen({ route, navigation }) {
  const { product } = route.params;
  const { addToCart } = useContext(CartContext);

  return (
    <View style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.img} />
      <Text style={styles.title}>{product.name}</Text>
      <Text style={styles.price}>₹{product.price}</Text>
      <Text>{product.description}</Text>

      <Button
        title="Add to Cart"
        onPress={() => {
          addToCart(product);
          navigation.navigate("Cart");
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  img: { width: "100%", height: 250, borderRadius: 8 },
  title: { fontSize: 20, fontWeight: "bold", marginVertical: 10 },
  price: { fontSize: 18, fontWeight: "600", marginBottom: 10 },
});