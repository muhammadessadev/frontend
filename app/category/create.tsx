import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { IP_ADDRESS } from '@/constants/endpoint';
import { router } from 'expo-router';

export default function CreateCategoryScreen() {
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('');
  const [color, setColor] = useState('');

  const handleCreate = async () => {
    if (!name || !icon || !color) {
      Alert.alert('Error', 'All fields are required.');
      return;
    }
    try {
      const res = await fetch(`${IP_ADDRESS}/addCategory`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category_name: name,
          category_icon: icon,
          category_color: color,
        }),
      });
      if (res.ok) {
        Alert.alert('Success', 'Category created!');
        router.back();
      } else {
        Alert.alert('Error', 'Failed to create category.');
      }
    } catch (e) {
      Alert.alert('Error', 'Failed to connect to server.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Create Category</Text>
      <TextInput
        placeholder="Category Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        placeholder="Icon (emoji or name)"
        value={icon}
        onChangeText={setIcon}
        style={styles.input}
      />
      <TextInput
        placeholder="Color (e.g. #FF0000)"
        value={color}
        onChangeText={setColor}
        style={styles.input}
      />
      <Button title="Create" onPress={handleCreate} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: 'white' },
  heading: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 5, marginBottom: 10 },
});