import React, { useEffect, useState } from "react";
import { View, Text, FlatList } from "react-native";
import { getPedidos, initDB } from "@/utils/data/db";

export default function Pedidos() {
  const [pedidos, setPedidos] = useState<any[]>([]);

  useEffect(() => {
    initDB();

    async function loadPedidos() {
      try {
        const rows = await getPedidos();
        setPedidos(rows);
      } catch (error) {
        console.error("Erro ao carregar pedidos:", error);
      }
    }

    loadPedidos();
  }, []);

  return (
    <View className="flex-1 bg-slate-900 p-6">
      <Text className="text-white text-2xl font-bold mb-4">
        Histórico de Pedidos
      </Text>

      {pedidos.length === 0 ? (
        <Text className="text-gray-400">Nenhum pedido realizado ainda.</Text>
      ) : (
        <FlatList
          data={pedidos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View className="bg-slate-800 rounded-lg p-4 mb-3">
              <Text className="text-white font-semibold">Pedido #{item.id}</Text>
              <Text className="text-gray-300">Endereço: {item.endereco}</Text>
              <Text className="text-gray-300">
                Total: R$ {item.total.toFixed(2)}
              </Text>
            </View>
          )}
        />
      )}
    </View>
  );
}
