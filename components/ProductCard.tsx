import { Text, View, TouchableOpacity, Image } from "react-native";
import React from "react";

const ProductCard = (props: any) => {
  return (
    <TouchableOpacity
      onPress={props.onPress}
      className={`bg-white rounded-2xl p-3 mb-4 shadow-lg ${
        props.grid ? "w-[48%]" : "w-full"
      }`}
      activeOpacity={0.8}
    >
      {/* ใช้ flex-row เพื่อให้รูปอยู่ซ้าย ข้อความอยู่ขวา */}
      <View className="flex-row">
        
        {/* รูป */}
        <Image
          className="w-24 h-24 rounded-xl"
          source={{ uri: props.image }}
          resizeMode="cover"
        />

        {/* ส่วนข้อความด้านขวา */}
        <View className="ml-3 flex-1 justify-between">
          <View>
            <Text className="text-lg font-semibold text-gray-800">
              {props.name}
            </Text>

            {props.description && (
              <Text className="text-gray-500 text-sm mt-1" numberOfLines={2}>
                {props.description}
              </Text>
            )}
          </View>

          <Text className="text-green-600 text-xl font-bold mt-2">
            ฿{props.price}
          </Text>
        </View>

      </View>
    </TouchableOpacity>
  );
};

export default ProductCard;
