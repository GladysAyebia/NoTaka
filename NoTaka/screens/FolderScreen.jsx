import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function FolderScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Folders</Text>
      {/* TODO: List folders and their notes */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22 },
});
