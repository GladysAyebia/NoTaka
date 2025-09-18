import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet, Text } from "react-native";

export default function NoteEditorScreen({ navigation }) {
  const [noteText, setNoteText] = useState("");

  const saveNote = () => {
    // TODO: Save to Firestore
    console.log("Note saved:", noteText);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>New Note</Text>
      <TextInput
        style={styles.editor}
        multiline
        placeholder="Start typing..."
        value={noteText}
        onChangeText={setNoteText}
      />
      <Button title="Save" onPress={saveNote} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, marginBottom: 10 },
  editor: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 6,
    textAlignVertical: "top",
  },
});
