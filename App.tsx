import "./global.css";
import { Text, View, ScrollView, Alert, TextInput } from "react-native";
import ProductCard from "./components/ProductCard";
import products from "./data";
import { useState } from "react";

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ทั้งหมด");

  const categories = ["ทั้งหมด", "ไทย", "นำเข้า", "ยอดนิยม", "ราคาถูก"];

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View className="flex-1 bg-gray-50">
      
      {/* Header Gradient */}
      <View className="bg-gradient-to-r from-green-500 to-green-300 py-10 px-4 rounded-b-3xl shadow-md">
        <Text className="text-4xl font-extrabold text-white text-center">
          Fruit Market 🥝
        </Text>
        <Text className="text-white text-center opacity-90 mt-1">
          สดใหม่ทุกวัน ส่งตรงจากสวน
        </Text>

        {/* Search Bar */}
        <View className="bg-white flex-row items-center px-4 py-3 rounded-2xl mt-6 shadow-lg">
          <TextInput
            placeholder="ค้นหาผลไม้..."
            value={search}
            onChangeText={setSearch}
            className="flex-1 text-gray-600"
          />
        </View>
      </View>

      {/* Product Grid */}
      <ScrollView className="flex-1 px-4 mt-4">
        <View className="flex-row flex-wrap justify-between">
          {filtered.map((p) => (
            <ProductCard
              key={p.id}
              name={p.name}
              price={p.price}
              image={p.image}
              description={p.description}   // ← เพิ่มตรงนี้
              onPress={() => Alert.alert("รายละเอียดสินค้า", p.name)}
              grid
            />
          ))}
        </View>

        <View className="h-10" />
      </ScrollView>
    </View>
  );
}
