import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { IP_ADDRESS } from '@/constants/endpoint';
import { useRouter } from 'expo-router';


const iconMap: Record<string, string> = {
  grocery_bag: '🛒',
  briefcase: '💼',
  weights: '🏋️‍♂️',
  ruler_and_pen: '✏️',
  graduation_cap: '🎓',
  megaphone: '📣',
  music_note: '🎵',
  heart_beat: '💚',
  film_strip: '🎬',
  house: '🏠',
};

export default function CategorySelectScreen() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch(`${IP_ADDRESS}/getCategories`)
      .then(res => {
        if (!res.ok) throw new Error('No categories found');
        return res.json();
      })
      .then(data => {
        setCategories(data);
        setLoading(false);
      })
      .catch(err => {
        setCategories([]);
        setLoading(false);
      });
  }, []);

  // Add "Create New" as a fake category at the end
  const displayCategories = [
    ...categories,
    {
      category_id: 'create',
      category_name: 'Create New',
      category_icon: '➕',
      category_color: '#40e0d0',
      isCreate: true,
    },
  ];

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#8A4DFF" />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.header}>Choose Category</Text>
      <FlatList
        data={displayCategories}
        keyExtractor={(item, idx) =>
          item.category_id ? item.category_id.toString() : idx.toString()
        }
        numColumns={3}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.catBox,
              { backgroundColor: item.category_color || '#eee' },
              item.isCreate && styles.createBox,
            ]}
            onPress={() => {
              if (item.isCreate) {
                router.push('/category/create');
              } else {
                router.push({
                  pathname: '/addTask',
                  params: {
                    category_id: item.category_id,
                    category_name: item.category_name,
                  },
                });
              }
            }}
            activeOpacity={0.8}
          >
            <Text style={styles.catIcon}>
              {iconMap[item.category_icon] || item.category_icon || '❓'}
            </Text>
            <Text style={styles.catName}>{item.category_name}</Text>
          </TouchableOpacity>
        )}
      />
      <TouchableOpacity style={styles.addBtn} onPress={() => router.push('/category/create')}>
        <Text style={styles.addBtnText}>Add Category</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#222',
    paddingTop: 40,
    paddingHorizontal: 10,
  },
  header: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    alignSelf: 'center',
    marginBottom: 18,
  },
  grid: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 20,
  },
  catBox: {
    width: 90,
    height: 90,
    borderRadius: 12,
    margin: 8,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  createBox: {
    borderWidth: 2,
    borderColor: '#fff',
    backgroundColor: '#222',
  },
  catIcon: {
    fontSize: 32,
    marginBottom: 6,
  },
  catName: {
    color: '#222',
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
  },
  addBtn: {
    backgroundColor: '#8A4DFF',
    borderRadius: 8,
    paddingVertical: 14,
    marginTop: 18,
    marginHorizontal: 10,
    alignItems: 'center',
    marginBottom:60,
  },
  addBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  center: {
    flex: 1,
    justifyContent: 'center',}
  })