
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TaskItem({ title, category, status }) {
  return (
    <View style={styles.taskCard}>
      <View style={styles.taskInfo}>
        <Text style={styles.taskTitle}>{title}</Text>
        <Text style={styles.taskCategory}>{category}</Text>
      </View>

      <Text
        style={[
          styles.status,
          status === 'Completed'
            ? styles.completed
            : styles.pending,
        ]}
      >
        {status}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  taskCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
  },
  taskInfo: {
    flex: 1,
    marginRight: 8,
  },
  taskTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#292D5E',
  },
  taskCategory: {
    fontSize: 12,
    color: '#888888',
    marginTop: 6,
  },
  status: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  pending: {
    color: '#D99020',
  },
  completed: {
    color: '#269B63',
  },
});
