import { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, FlatList } from 'react-native';
import { db } from './firebase/firebase';
import { collection, onSnapshot, addDoc } from 'firebase/firestore';

export default function App() {
  const [inputText, setInputText] = useState('');
  const [list, setList] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'stuff'), (snap) => {     //collects the data from the database.
      setList(snap.docs.map(doc => ({ id: doc.id, ...doc.data() }))); //magic to transform your data into a neat list your app can read.
    });
    return () => unsub();
  }, []);

  const handleUpdate = async () => {
    if (inputText.trim()) {
      await addDoc(collection(db, 'stuff'), { text: inputText });
      setInputText('');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="67"
        value={inputText}
        onChangeText={setInputText}
      />
      <Button title="Add" onPress={handleUpdate} />

      <FlatList
        data={list}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.listItem}>{item.text}</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 50, backgroundColor: '#fff' },
  input: { borderWidth: 1, padding: 10, marginBottom: 10 },
  listItem: { fontSize: 18, marginVertical: 5 }
});
