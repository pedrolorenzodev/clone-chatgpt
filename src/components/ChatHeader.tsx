import {
  MessageCircleDashed,
  TextAlignStart,
  UserRoundPlus,
} from "lucide-react-native";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export const ChatHeader = () => {
  const { top } = useSafeAreaInsets();
  return (
    <View style={[styles.header, { paddingTop: top }]}>
      <View style={styles.leftGroup}>
        <Pressable
          style={({ pressed }) => [
            styles.menuButton,
            { backgroundColor: pressed ? "#333" : "#212121" },
          ]}
        >
          <TextAlignStart size={24} color="#fff" />
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.modelButton,
            { backgroundColor: pressed ? "#333" : "#212121" },
          ]}
        >
          <Text style={styles.modelTitle}>ChatGPT</Text>
        </Pressable>
      </View>
      <View style={styles.rightGroup}>
        <Pressable
          style={({ pressed }) => ({
            backgroundColor: pressed ? "#333" : "#212121",
            borderRadius: 100,
            height: 40,
            width: 40,
            alignItems: "center",
            justifyContent: "center",
          })}
        >
          <UserRoundPlus size={22} color="#fff" />
        </Pressable>
        <Pressable
          style={({ pressed }) => ({
            backgroundColor: pressed ? "#333" : "transparent",
            borderRadius: 100,
            height: 40,
            width: 40,
            alignItems: "center",
            justifyContent: "center",
          })}
        >
          <MessageCircleDashed size={22} strokeWidth={2.5} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
  },
  leftGroup: {
    flexDirection: "row",
    gap: 10,
  },
  menuButton: {
    height: 45,
    width: 45,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 100,
    borderWidth: 1,
    borderColor: "#444444",
  },
  modelButton: {
    paddingHorizontal: 15,
    height: 45,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 100,
    borderWidth: 1,
    borderColor: "#444444",
  },
  modelTitle: {
    color: "#FFF",
    fontSize: 17,
    fontWeight: "500",
  },
  rightGroup: {
    flexDirection: "row",
    height: 45,
    paddingHorizontal: 2,
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: "#444444",
    backgroundColor: "#212121",
  },
});

export default ChatHeader;
