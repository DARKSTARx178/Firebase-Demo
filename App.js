import { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { db } from './firebase/firebase';
// Added deleteDoc to the imports
import { collection, onSnapshot, addDoc, updateDoc, doc, deleteDoc } from 'firebase/firestore';

export default function App() {
  const [inputText, setInputText] = useState('');
  const [list, setList] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'stuff'), (snap) => {
      setList(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, []);

  const handleUpdate = async () => {
    if (inputText.trim()) {
      await addDoc(collection(db, 'stuff'), { text: inputText });
      setInputText('');
    }
  };

  const handleEdit = async (id) => {
    const docRef = doc(db, 'stuff', id);
    await updateDoc(docRef, {
      text: inputText || "blank"
    });
    setInputText('');
  };

  // New delete function
  const handleDelete = async (id) => {
    const docRef = doc(db, 'stuff', id);
    await deleteDoc(docRef);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={inputText}
        onChangeText={setInputText}
        placeholder="add and update"
      />
      <Button title="Add New" onPress={handleUpdate} />

      <FlatList
        data={list}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <Text style={styles.listItem}>{item.text}</Text>
            <Button title="Update" onPress={() => handleEdit(item.id)} color="orange" />
            {/* Added Delete Button */}
            <Button title="Delete" onPress={() => handleDelete(item.id)} color="red" />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 50, backgroundColor: '#fff' },
  input: { borderWidth: 1, padding: 10, marginBottom: 10 },
  listItem: { fontSize: 18, flex: 1 },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 5,
    gap: 5 // Added a little gap between buttons
  }
});
