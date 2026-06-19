import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";

import {
  router,
  useLocalSearchParams,
} from "expo-router";

export default function Cadastro() {
  const params = useLocalSearchParams();
  const emailInicial = String(params.email || "");

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState(emailInicial);
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");

  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const cadastrar = () => {
    if (!nome.trim()) {
      Alert.alert("Erro", "Digite seu nome.");
      return;
    }

    if (!emailValido.test(email)) {
      Alert.alert("Erro", "Digite um e-mail válido.");
      return;
    }

    if (senha.length < 6) {
      Alert.alert(
        "Erro",
        "A senha deve ter pelo menos 6 caracteres."
      );
      return;
    }

    if (senha !== confirmarSenha) {
      Alert.alert(
        "Erro",
        "As senhas não coincidem."
      );
      return;
    }

    router.replace("/home");
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.logo}>Ecomarket</Text>
          </View>

          <View style={styles.content}>
            <Text style={styles.title}>Criar uma conta</Text>

            <Text style={styles.subtitle}>
              Insira as informações solicitadas para concluir o cadastro
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Nome de usuário"
              value={nome}
              onChangeText={setNome}
            />

            <TextInput
              style={styles.input}
              placeholder="email@dominio.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <TextInput
              style={styles.input}
              placeholder="Senha"
              value={senha}
              onChangeText={setSenha}
              secureTextEntry
            />

            <TextInput
              style={styles.input}
              placeholder="Confirmar senha"
              value={confirmarSenha}
              onChangeText={setConfirmarSenha}
              secureTextEntry
            />

            <TouchableOpacity
              style={styles.button}
              onPress={cadastrar}
            >
              <Text style={styles.buttonText}>
                Continuar
              </Text>
            </TouchableOpacity>

            <View style={styles.footerContainer}>
              <Text style={styles.footer}>
                Ao clicar em continuar, você concorda com os nossos
              </Text>

              <Text style={styles.footerLinks}>
                Termos de Serviço e com a Política de Privacidade
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  keyboard: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingBottom: 350,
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
    marginBottom: 25,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
  },

  button: {
    marginTop: 20,
    backgroundColor: "#4D8A43",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  footerContainer: {
    marginTop: 25,
    alignItems: "center",
    marginBottom: 80,
  },

  footer: {
    textAlign: "center",
    color: "#777",
    fontSize: 12,
  },

  footerLinks: {
    textAlign: "center",
    fontSize: 12,
    color: "#333",
    marginTop: 2,
  },
});