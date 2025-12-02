import React, { useContext } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { CartContext } from "../context/CartContext";

export default function CartScreen() {
  const { cart, remove, increase, decrease } = useContext(CartContext);

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <View style={{ flex: 1, padding: 15 }}>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.name}>{item.name}</Text>

            <View style={styles.qtyRow}>
              <TouchableOpacity onPress={() => decrease(item.id)}>
                <Text style={styles.btn}>-</Text>
              </TouchableOpacity>
              <Text style={styles.qty}>{item.quantity}</Text>
              <TouchableOpacity onPress={() => increase(item.id)}>
                <Text style={styles.btn}>+</Text>
              </TouchableOpacity>
            </View>

            <Text>₹{item.price * item.quantity}</Text>

            <TouchableOpacity onPress={() => remove(item.id)}>
              <Text style={{ color: "red" }}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <Text style={styles.total}>Total: ₹{total}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },
  name: { width: 100 },
  qtyRow: { flexDirection: "row", alignItems: "center" },
  btn: { fontSize: 22, paddingHorizontal: 10 },
  qty: { marginHorizontal: 10 },
  total: { fontSize: 20, fontWeight: "bold", marginTop: 20 },
});