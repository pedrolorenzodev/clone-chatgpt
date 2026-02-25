import { CodeXml, FileText, GraduationCap, Image } from "lucide-react-native";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export const ChatEmptyState = ({ layoutHeight }: { layoutHeight: number }) => {
  return (
    <View style={[styles.container, { minHeight: layoutHeight }]}>
      <Text style={styles.title}>What can I help with?</Text>
      <View style={styles.chipGroup}>
        <Pressable style={styles.chip}>
          <Image size={22} color="#439E50" />
          <Text style={styles.chipLabel}>Create image</Text>
        </Pressable>
        <Pressable style={styles.chip}>
          <FileText size={22} color="#D4865F" />
          <Text style={styles.chipLabel}>Summarize text</Text>
        </Pressable>
        <Pressable style={styles.chip}>
          <GraduationCap size={22} color="#85D9ED" />
          <Text style={styles.chipLabel}>Get advice</Text>
        </Pressable>
        <Pressable style={styles.chip}>
          <CodeXml size={22} color="#7558F7" />
          <Text style={styles.chipLabel}>Code</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    gap: 25,
  },
  title: {
    fontSize: 25,
    fontWeight: "600",
    color: "#fff",
  },
  chipGroup: {
    flexDirection: "row",
    rowGap: 16,
    columnGap: 10,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  chip: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 15,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 100,
    borderWidth: 1.5,
    borderColor: "#1c1b1b",
  },
  chipLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#646464",
  },
});

export default ChatEmptyState;
