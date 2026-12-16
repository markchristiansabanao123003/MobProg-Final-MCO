
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

export default function TaskItem({
  title,
  category,
  status,
  onToggle,
  onDelete,
}) {
  const isCompleted = status === 'Completed';

  return (
    <View style={styles.taskCard}>
      <View style={styles.taskInfo}>
        <Text
          style={[
            styles.taskTitle,
            isCompleted && styles.completedTitle,
          ]}
        >
          {title}
        </Text>

        <Text style={styles.taskCategory}>
          {category}
        </Text>

        <View style={styles.actions}>
          <TouchableOpacity
            style={[
              styles.statusButton,
              isCompleted
                ? styles.completedButton
                : styles.pendingButton,
            ]}
            onPress={onToggle}
          >
            <Text
              style={[
                styles.statusText,
                isCompleted
                  ? styles.completedText
                  : styles.pendingText,
              ]}
            >
              {status}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={onDelete}
          >
            <Text style={styles.deleteText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  taskCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  taskInfo: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#292D5E',
  },
  completedTitle: {
    textDecorationLine: 'line-through',
    color: '#999999',
  },
  taskCategory: {
    fontSize: 12,
    color: '#888888',
    marginTop: 6,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 10,
  },
  statusButton: {
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  pendingButton: {
    backgroundColor: '#FFF3DC',
  },
  completedButton: {
    backgroundColor: '#E0F5E9',
  },
  statusText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  pendingText: {
    color: '#D99020',
  },
  completedText: {
    color: '#269B63',
  },
  deleteButton: {
    backgroundColor: '#FCE8E8',
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  deleteText: {
    color: '#D93030',
    fontSize: 11,
    fontWeight: 'bold',
  },
});
