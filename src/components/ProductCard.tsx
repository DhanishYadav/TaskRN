import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Product } from "../types";

interface Props {
  product: Product;
  onPress: () => void;
}

export default function ProductCard({ product, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: product.image }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.title}>{product.name}</Text>
        <Text numberOfLines={2} style={styles.short}>{product.shortDesc}</Text>
        <Text style={styles.price}>₹ {product.price}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginVertical: 8,
    elevation: 3,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 6,
    marginRight: 12,
    resizeMode: "contain",
  },
  info: { flex: 1 },
  title: {
    fontSize: 16,
    fontWeight: "600",
  },
  short: {
    color: "#777",
    marginVertical: 5,
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1e90ff",
  },
});
