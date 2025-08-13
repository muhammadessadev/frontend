import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { IP_ADDRESS } from '@/constants/endpoint';

export default function IndexScreen() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState('');
  const router = useRouter();

  // Fetch tasks for the logged-in user
  const fetchTasks = async () => {
    setLoading(true);
    try {
      const userId = await AsyncStorage.getItem('userId');
      const name = await AsyncStorage.getItem('userName');
      setUserName(name || '');
      if (!userId) {
        setTasks([]);
        setLoading(false);
        return;
      }
      const res = await fetch(`${IP_ADDRESS}/tasks/${userId}`);
      const data = await res.json();
      setTasks(data.tasks || []);
    } catch (err) {
      setTasks([]);
    }
    setLoading(false);
  };

  // Fetch tasks when screen is focused
  useFocusEffect(
    React.useCallback(() => {
      fetchTasks();
    }, [])
  );

  return (
    <View style={styles.container}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <Ionicons name="menu" size={24} color="white" />
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Text style={styles.title}>Tasks</Text>
          {userName ? (
            <Text style={styles.userName}>Hello, {userName}!</Text>
          ) : null}
        </View>
        <Ionicons name="person-circle-outline" size={32} color="white" />
      </View>

      {/* Center illustration or tasks */}
      <View style={styles.centerContent}>
        {loading ? (
          <ActivityIndicator size="large" color="#8A4DFF" />
        ) : tasks.length === 0 ? (
          <>
            <Image
              source={require('../../assets/images/what.png')}
              style={styles.image}
              resizeMode="contain"
            />
            <Text style={styles.heading}>What do you want to do today?</Text>
            <Text style={styles.subText}>Tap + to add your tasks</Text>
          </>
        ) : (
          <>
            <Text style={styles.heading}>Your Tasks</Text>
            <FlatList
              data={tasks}
              keyExtractor={item => item.id?.toString() || item.task_id?.toString() || Math.random().toString()}
              renderItem={({ item }) => (
                <View style={styles.taskItem}>
                  <Text style={styles.taskTitle}>{item.title}</Text>
                  {item.description ? (
                    <Text style={styles.taskDesc}>{item.description}</Text>
                  ) : null}
                  <Text style={styles.taskMeta}>
                    {item.due_date ? `Due: ${item.due_date}` : ''}
                    {item.priority ? `  |  Priority: ${item.priority}` : ''}
                  </Text>
                </View>
              )}
              contentContainerStyle={{ paddingBottom: 30 }}
            />
          </>
        )}
      </View>

      {/* Add Task Floating Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/addTask')}
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111' },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingTop: 50,
  },
  title: { fontSize: 20, color: 'white', fontWeight: 'bold' },
  userName: { color: '#bbb', fontSize: 14, marginTop: 2 },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    width: '100%',
  },
  image: { width: 200, height: 150, marginBottom: 20 },
  heading: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
    textAlign: 'center',
    marginBottom: 5,
  },
  subText: { fontSize: 14, color: '#bbb', textAlign: 'center' },
  taskItem: {
    backgroundColor: '#232323',
    borderRadius: 10,
    padding: 16,
    marginVertical: 8,
    width: 320,
    alignSelf: 'center',
  },
  taskTitle: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
  },
  taskDesc: {
    color: '#bbb',
    fontSize: 14,
    marginBottom: 4,
  },
  taskMeta: {
    color: '#aaa',
    fontSize: 12,
  },
  fab: {

    bottom: 32,
    backgroundColor: '#8A4DFF',
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf:"center",
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
   },
  })