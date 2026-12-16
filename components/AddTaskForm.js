
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

export default function AddTaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState('');
  const [category, setCategory] = useState('School');

  const categories = ['School', 'Personal', 'Projects'];

  const handleAddTask = () => {
    if (!title.trim() || !type.trim()) {
      Alert.alert('Missing Information', 'Please complete all fields.');
      return;
    }

    const newTask = {
      id: Date.now().toString(),
      title: title.trim(),
      category: category,
      type: type.trim(),
      status: 'Pending',
    };

    onAddTask(newTask);

    setTitle('');
    setType('');
    setCategory('School');

    Alert.alert('Success', 'Your task has been added!');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Add New Task</Text>

      <Text style={styles.label}>Task Title</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter task title"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Category</Text>

      <View style={styles.categoryContainer}>
        {categories.map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.categoryButton,
              category === item && styles.selectedCategory,
            ]}
            onPress={() => setCategory(item)}
          >
            <Text
              style={[
                styles.categoryText,
                category === item && styles.selectedText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Task Type</Text>
      <TextInput
        style={styles.input}
        placeholder="Example: Assignment, Quiz"
        value={type}
        onChangeText={setType}
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={handleAddTask}
      >
        <Text style={styles.addButtonText}>+ Add Task</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginTop: 25,
    elevation: 2,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#292D5E',
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#292D5E',
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#F5F6FA',
    padding: 13,
    borderRadius: 8,
    fontSize: 14,
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryButton: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#F0F0F5',
  },
  selectedCategory: {
    backgroundColor: '#292D5E',
  },
  categoryText: {
    color: '#555555',
    fontSize: 12,
  },
  selectedText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: '#292D5E',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 22,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
