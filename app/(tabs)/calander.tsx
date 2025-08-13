// screens/CalendarScreen.js
import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Calendar } from 'react-native-calendars';

const sampleTasks = [
  { id: '1', taskName: 'Doctor Appointment', date: '2025-08-20' },
  { id: '2', taskName: 'Buy Groceries', date: '2025-08-20' },
  { id: '3', taskName: 'Meeting with Team', date: '2025-08-22' },
];

export default function CalendarScreen() {
  const [selectedDay, setSelectedDay] = useState(new Date().toISOString().slice(0, 10));

  // Filter tasks for the selected date
  const filteredTasks = sampleTasks.filter(t => t.date === selectedDay);

  return (
    <View style={styles.container}>
      <Calendar
        onDayPress={day => setSelectedDay(day.dateString)}
        markedDates={{
          [selectedDay]: { selected: true, selectedColor: '#7F3DFF' },
        }}
        theme={{
          selectedDayBackgroundColor: '#7F3DFF',
          todayTextColor: '#7F3DFF',
          arrowColor: '#7F3DFF',
          monthTextColor: '#fff',
          textDayFontWeight: 'bold',
          textSectionTitleColor: '#fff',
          backgroundColor: '#181818',
          calendarBackground: '#181818',
          dayTextColor: '#fff',
          textDisabledColor: '#555',
        }}
      />

      <Text style={styles.taskHeading}>Tasks on {selectedDay}</Text>
      <FlatList
        data={filteredTasks}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskCard}>
            <Text style={styles.taskText}>{item.taskName}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.noTaskText}>No tasks for this date.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#181818', padding: 10 },
  taskHeading: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginTop: 20, marginBottom: 10 },
  taskCard: {
    backgroundColor: '#232323',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
  },
  taskText: { color: '#fff', fontSize: 18 },
  noTaskText: { color: '#888', fontSize: 16, textAlign: 'center', marginTop: 20 },
});
