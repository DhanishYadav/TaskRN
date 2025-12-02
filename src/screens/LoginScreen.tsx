import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import Input from "../components/Input";
import Button from "../components/Button";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isEmailValid = /\S+@\S+\.\S+/.test(email);
  const isPasswordValid = password.length >= 8;

  const isValid = isEmailValid && isPasswordValid;

  return (
    <View style={styles.container}>
      <Input label="Email" value={email} onChangeText={setEmail} />
      {!isEmailValid && email.length > 0 && (<Text style={styles.error}>Invalid Email</Text>)}

      <Input
        label="Password"
        value={password}
        secureTextEntry
        onChangeText={setPassword}
      />
      {!isPasswordValid && password.length > 0 && (
        <Text style={styles.error}>Min 8 characters</Text>
      )}

      <Button
        title="Login"
        disabled={!isValid}
        onPress={() => navigation.navigate("Products")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  error: { color: "red", marginTop: 4 },
});