// src/app/checkout.tsx
import { useState } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform, 
  Alert 
} from "react-native";
import { useRouter } from "expo-router";
import { useCartStore } from "@/stores/helpers/cart-store";
import { addPedido } from "@/utils/data/db";
import { Header } from "@/components/header";

export default function Checkout() {
  const [endereco, setEndereco] = useState("");
  const cartStore = useCartStore();
  const router = useRouter();

  const total = cartStore.items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  async function handleFinalizarPedido() {
    if (!endereco.trim()) {
      return Alert.alert("Erro", "Por favor, preencha o endereço");
    }

    await addPedido(endereco, total);

    Alert.alert("✅ Pedido finalizado", "Obrigado pela compra ☕");

    cartStore.clear();
    router.replace("/"); // volta para tela inicial
  }

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-slate-900 p-5"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Header title="Finalizar Pedido" />

      <View className="mt-6">
        <Text className="text-white text-lg mb-2">Endereço de entrega:</Text>
        <TextInput
          className="bg-slate-800 text-white p-4 rounded-lg"
          placeholder="Digite seu endereço"
          placeholderTextColor="#aaa"
          value={endereco}
          onChangeText={setEndereco}
        />
      </View>

      <View className="mt-6">
        <Text className="text-white text-lg">
          Total: <Text className="text-lime-400">R$ {total.toFixed(2)}</Text>
        </Text>
      </View>

      <TouchableOpacity
        onPress={handleFinalizarPedido}
        className="mt-6 bg-lime-500 py-4 rounded-lg items-center shadow-lg"
      >
        <Text className="text-slate-900 font-bold text-lg">
          Confirmar pedido
        </Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}
