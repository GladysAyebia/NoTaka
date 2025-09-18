import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to NoTaka</Text>
      <Button
        title="Create New Note"
        onPress={() => navigation.navigate("NoteEditor")}
      />
      <Button
        title="View Folders"
        onPress={() => navigation.navigate("Folder")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, marginBottom: 20 },
});
