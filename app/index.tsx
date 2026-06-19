import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from "react-native";

import { router } from "expo-router";

export default function Index() {
  const [email, setEmail] = useState("");

  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const continuar = () => {
    if (!email.trim()) {
      Alert.alert(
        "Campo obrigatório",
        "Digite um endereço de e-mail."
      );
      return;
    }

    if (!emailValido.test(email)) {
      Alert.alert(
        "E-mail inválido",
        "Digite um e-mail válido.\n\nExemplo: usuario@gmail.com"
      );
      return;
    }

    router.push({
      pathname: "/cadastro",
      params: { email },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>Ecomarket</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Criar uma conta</Text>

        <Text style={styles.subtitle}>
          Insira seu e-mail para se cadastrar neste aplicativo
        </Text>

        <TextInput
          style={styles.input}
          placeholder="email@dominio.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TouchableOpacity
          style={[
            styles.button,
            !emailValido.test(email) && styles.buttonDisabled,
          ]}
          onPress={continuar}
        >
          <Text style={styles.buttonText}>Continuar</Text>
        </TouchableOpacity>

        <View style={styles.dividerContainer}>
          <View style={styles.line} />
          <Text style={styles.or}>ou</Text>
          <View style={styles.line} />
        </View>

        <TouchableOpacity style={styles.socialButton}>
          <Text style={styles.socialText}>
            Continuar com o Google
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialButton}>
          <Text style={styles.socialText}>
            Continuar com a Apple
          </Text>
        </TouchableOpacity>

        <Text style={styles.loginText}>
          Já tem uma conta?
          <Text style={styles.loginLink}> Faça login</Text>
        </Text>

        <Text style={styles.footer}>
          Ao clicar em continuar, você concorda com os nossos
          Termos de Serviço e com a Política de Privacidade
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  header: {
    height: 250,
    backgroundColor: "#7DAF63",
    borderBottomLeftRadius: 200,
    borderBottomRightRadius: 200,
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#fff",
  },

  content: {
    flex: 1,
    paddingHorizontal: 30,
    marginTop: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },

  subtitle: {
    textAlign: "center",
    color: "#666",
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#4D8A43",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonDisabled: {
    backgroundColor: "#A5C5A0",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 15,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#ddd",
  },

  or: {
    marginHorizontal: 10,
    color: "#777",
  },

  socialButton: {
    backgroundColor: "#F1F1F1",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 8,
  },

  socialText: {
    fontSize: 15,
    fontWeight: "500",
  },

  loginText: {
    textAlign: "center",
    marginTop: 10,
  },

  loginLink: {
    color: "#2E7D32",
    fontWeight: "bold",
  },

  footer: {
    textAlign: "center",
    color: "#777",
    fontSize: 12,
    marginTop: 10,
    paddingHorizontal: 10,
  },
});