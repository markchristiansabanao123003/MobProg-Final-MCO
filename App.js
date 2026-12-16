
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Alert,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import TaskItem from './components/TaskItem';
import initialTasks from './data/tasks';
import AddTaskForm from './components/AddTaskForm';

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchText, setSearchText] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Load saved tasks when the app starts
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const savedTasks = await AsyncStorage.getItem('student_tasks');

        if (savedTasks !== null) {
          const parsedTasks = JSON.parse(savedTasks);

          if (Array.isArray(parsedTasks)) {
            setTasks(parsedTasks);
          }
        }
      } catch (error) {
        console.log('Error loading tasks:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadTasks();
  }, []);

  // Save tasks whenever the task list changes
  useEffect(() => {
    const saveTasks = async () => {
      if (isLoading) {
        return;
      }

      try {
        await AsyncStorage.setItem(
          'student_tasks',
          JSON.stringify(tasks)
        );
      } catch (error) {
        console.log('Error saving tasks:', error);
      }
    };

    saveTasks();
  }, [tasks, isLoading]);

  // Add a new task
  const handleAddTask = (newTask) => {
    setTasks((currentTasks) => [...currentTasks, newTask]);
  };

  // Toggle task status
  const handleToggleTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status:
                task.status === 'Completed'
                  ? 'Pending'
                  : 'Completed',
            }
          : task
      )
    );
  };

  // Delete task
  const handleDeleteTask = (taskId) => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setTasks((currentTasks) =>
              currentTasks.filter(
                (task) => task.id !== taskId
              )
            );
          },
        },
      ]
    );
  };

  // Calculate task summaries
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === 'Completed'
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  // Filter tasks by category
  const categoryFilteredTasks =
    selectedCategory === 'All'
      ? tasks
      : tasks.filter(
          (task) => task.category === selectedCategory
        );

  // Search tasks by title
  const filteredTasks = categoryFilteredTasks.filter(
    (task) =>
      task.title.toLowerCase().includes(
        searchText.trim().toLowerCase()
      )
  );

  const categories = ['All', 'School', 'Personal', 'Projects'];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#292D5E" />
          <Text style={styles.loadingText}>
            Loading your tasks...
          </Text>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>

          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>Hello, Student! 👋</Text>
              <Text style={styles.date}>Your academic planner</Text>
            </View>

            <View style={styles.profile}>
              <Text style={styles.profileText}>S</Text>
            </View>
          </View>

          {/* Dashboard */}
          <View style={styles.content}>
            <Text style={styles.title}>My Tasks</Text>

            <Text style={styles.subtitle}>
              Organize your day, one task at a time.
            </Text>

            {/* Task Summary */}
            <View style={styles.summaryContainer}>
              <View style={styles.summaryCard}>
                <Text style={styles.cardNumber}>{totalTasks}</Text>
                <Text style={styles.cardLabel}>Total Tasks</Text>
              </View>

              <View style={styles.summaryCard}>
                <Text style={styles.cardNumber}>{completedTasks}</Text>
                <Text style={styles.cardLabel}>Completed</Text>
              </View>

              <View style={styles.summaryCard}>
                <Text style={styles.cardNumber}>{pendingTasks}</Text>
                <Text style={styles.cardLabel}>Pending</Text>
              </View>
            </View>

            {/* Welcome Card */}
            <View style={styles.welcomeCard}>
              <Text style={styles.welcome}>
                Welcome to Student Task Manager!
              </Text>

              <Text style={styles.description}>
                Manage your school activities and stay productive.
              </Text>
            </View>

            {/* Add Task Form */}
            <AddTaskForm onAddTask={handleAddTask} />

            {/* Task List Section */}
            <View style={styles.taskSection}>
              <Text style={styles.sectionTitle}>My Activities</Text>

              <Text style={styles.sectionSubtitle}>
                Your upcoming academic activities
              </Text>

              {/* Search Bar */}
              <TextInput
                style={styles.searchInput}
                placeholder="Search tasks..."
                value={searchText}
                onChangeText={setSearchText}
              />

              {/* Category Filters */}
              <View style={styles.filterContainer}>
                {categories.map((category) => (
                  <TouchableOpacity
                    key={category}
                    style={[
                      styles.filterButton,
                      selectedCategory === category &&
                        styles.selectedFilter,
                    ]}
                    onPress={() => setSelectedCategory(category)}
                  >
                    <Text
                      style={[
                        styles.filterText,
                        selectedCategory === category &&
                          styles.selectedFilterText,
                      ]}
                    >
                      {category}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Task List or Empty State */}
              {filteredTasks.length === 0 ? (
                <View style={styles.emptyContainer}>
                  <Text style={styles.emptyIcon}>📋</Text>

                  <Text style={styles.emptyTitle}>
                    {tasks.length === 0
                      ? 'No Tasks Yet!'
                      : searchText.trim() !== ''
                        ? 'No Matching Tasks'
                        : 'No Tasks in This Category'}
                  </Text>

                  <Text style={styles.emptyDescription}>
                    {tasks.length === 0
                      ? 'Start organizing your activities by adding your first task.'
                      : searchText.trim() !== ''
                        ? 'Try another search term or check your spelling.'
                        : 'Try selecting another category or add a new task.'}
                  </Text>
                </View>
              ) : (
                filteredTasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    title={task.title}
                    category={`${task.category} • ${task.type}`}
                    status={task.status}
                    onToggle={() => handleToggleTask(task.id)}
                    onDelete={() => handleDeleteTask(task.id)}
                  />
                ))
              )}
            </View>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#777777',
  },
  header: {
    paddingHorizontal: 25,
    paddingVertical: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#292D5E',
  },
  date: {
    fontSize: 13,
    color: '#777777',
    marginTop: 5,
  },
  profile: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: '#292D5E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#292D5E',
  },
  subtitle: {
    fontSize: 14,
    color: '#777777',
    marginTop: 8,
  },
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    width: '31%',
    paddingVertical: 22,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 3,
    borderWidth: 1,
    borderColor: '#EEEEF5',
  },
  cardNumber: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#292D5E',
  },
  cardLabel: {
    fontSize: 11,
    color: '#777777',
    marginTop: 8,
    textAlign: 'center',
  },
  welcomeCard: {
    marginTop: 25,
    padding: 25,
    backgroundColor: '#292D5E',
    borderRadius: 18,
    elevation: 3,
  },
  welcome: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  description: {
    fontSize: 14,
    color: '#E0E1F0',
    marginTop: 10,
    lineHeight: 22,
  },
  taskSection: {
    marginTop: 30,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#292D5E',
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#777777',
    marginTop: 5,
    marginBottom: 15,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginBottom: 15,
    elevation: 1,
  },
  filterContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 18,
  },
  filterButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  selectedFilter: {
    backgroundColor: '#292D5E',
    borderColor: '#292D5E',
  },
  filterText: {
    fontSize: 12,
    color: '#555555',
    fontWeight: '600',
  },
  selectedFilterText: {
    color: '#FFFFFF',
  },
  emptyContainer: {
    backgroundColor: '#FFFFFF',
    padding: 30,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 5,
    elevation: 2,
  },
  emptyIcon: {
    fontSize: 45,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#292D5E',
    textAlign: 'center',
  },
  emptyDescription: {
    fontSize: 13,
    color: '#888888',
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 8,
  },
});
