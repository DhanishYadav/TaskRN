import React, { useEffect, useState } from "react";
import { View, FlatList, ActivityIndicator } from "react-native";
import ProductCard from "../components/ProductCard";
import { Product } from "../types";

export default function ProductListScreen({ navigation }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await fetch("https://fakestoreapi.com/products");
      const json = await res.json();
      // Map API fields → match our Product type
      const formatted: Product[] = json.map((item: any) => ({
        id: String(item.id),
        name: item.title,
        shortDesc: item.category,
        description: item.description,
        price: item.price,
        image: item.image,
      }));

      setProducts(formatted);
    } catch (error) {
      console.error("API Error", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) return <ActivityIndicator size="large" style={{ marginTop: 40 }} />;

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate("Details", { product: item })}
          />
        )}
      />
    </View>
  );
}