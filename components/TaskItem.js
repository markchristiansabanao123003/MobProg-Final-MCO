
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
      <View style={styles.topRow}>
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
        </View>

        <View
          style={[
            styles.statusBadge,
            isCompleted
              ? styles.completedBadge
              : styles.pendingBadge,
          ]}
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
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.actions}>
        <TouchableOpacity
          style={[
            styles.statusButton,
            isCompleted
              ? styles.undoButton
              : styles.completeButton,
          ]}
          onPress={onToggle}
        >
          <Text style={styles.actionText}>
            {isCompleted ? '↩ Undo' : '✓ Complete'}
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
  );
}

const styles = StyleSheet.create({
  taskCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 15,
    marginBottom: 14,
    elevation: 3,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  taskInfo: {
    flex: 1,
    marginRight: 10,
  },
  taskTitle: {
    fontSize: 16,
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
    marginTop: 7,
  },
  statusBadge: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  pendingBadge: {
    backgroundColor: '#FFF3DC',
  },
  completedBadge: {
    backgroundColor: '#E0F5E9',
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  pendingText: {
    color: '#D99020',
  },
  completedText: {
    color: '#269B63',
  },
  divider: {
    height: 1,
    backgroundColor: '#EEEEF2',
    marginVertical: 15,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statusButton: {
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 8,
  },
  completeButton: {
    backgroundColor: '#292D5E',
  },
  undoButton: {
    backgroundColor: '#E9EAF5',
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  deleteButton: {
    backgroundColor: '#FCE8E8',
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 8,
  },
  deleteText: {
    color: '#D93030',
    fontSize: 11,
    fontWeight: 'bold',
  },
});
