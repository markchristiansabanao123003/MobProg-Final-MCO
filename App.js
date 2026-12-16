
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

  // Load saved tasks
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

  // Save tasks whenever they change
  useEffect(() => {
    const saveTasks = async () => {
      if (isLoading) return;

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

  // Add task
  const handleAddTask = (newTask) => {
    setTasks((currentTasks) => [...currentTasks, newTask]);
  };

  // Complete or undo task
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
              currentTasks.filter((task) => task.id !== taskId)
            );
          },
        },
      ]
    );
  };

  // Dashboard calculations
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === 'Completed'
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  const progressPercentage =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  // Filter by category
  const categoryFilteredTasks =
    selectedCategory === 'All'
      ? tasks
      : tasks.filter(
          (task) => task.category === selectedCategory
        );

  // Search by title
  const filteredTasks = categoryFilteredTasks.filter(
    (task) =>
      task.title.toLowerCase().includes(
        searchText.trim().toLowerCase()
      )
  );

  const categories = ['All', 'School', 'Personal', 'Projects'];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#20264F"
      />

      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#5264D8" />
          <Text style={styles.loadingText}>
            Preparing your dashboard...
          </Text>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Modern Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.headerLabel}>
                STUDENT TASK MANAGER
              </Text>
              <Text style={styles.greeting}>
                Hello, Student! 👋
              </Text>
              <Text style={styles.headerSubtitle}>
                Let's make today productive.
              </Text>
            </View>

            <View style={styles.profile}>
              <Text style={styles.profileText}>S</Text>
            </View>
          </View>

          <View style={styles.content}>
            {/* Dashboard Heading */}
            <View style={styles.headingContainer}>
              <View>
                <Text style={styles.title}>Dashboard</Text>
                <Text style={styles.subtitle}>
                  Here's your productivity overview.
                </Text>
              </View>
              <Text style={styles.dateBadge}>
                TODAY
              </Text>
            </View>

            {/* Progress Card */}
            <View style={styles.progressCard}>
              <View style={styles.progressTop}>
                <View>
                  <Text style={styles.progressLabel}>
                    OVERALL PROGRESS
                  </Text>
                  <Text style={styles.progressTitle}>
                    Keep it up!
                  </Text>
                </View>

                <View style={styles.progressCircle}>
                  <Text style={styles.progressPercentage}>
                    {progressPercentage}%
                  </Text>
                </View>
              </View>

              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${progressPercentage}%` },
                  ]}
                />
              </View>

              <Text style={styles.progressDescription}>
                {completedTasks} out of {totalTasks} tasks completed.
              </Text>
            </View>

            {/* Summary Cards */}
            <Text style={styles.sectionTitle}>
              Task Overview
            </Text>

            <View style={styles.summaryContainer}>
              <View style={styles.summaryCard}>
                <Text style={styles.summaryIcon}>📚</Text>
                <Text style={styles.cardNumber}>
                  {totalTasks}
                </Text>
                <Text style={styles.cardLabel}>
                  Total Tasks
                </Text>
              </View>

              <View style={styles.summaryCard}>
                <Text style={styles.summaryIcon}>✅</Text>
                <Text style={styles.cardNumber}>
                  {completedTasks}
                </Text>
                <Text style={styles.cardLabel}>
                  Completed
                </Text>
              </View>

              <View style={styles.summaryCard}>
                <Text style={styles.summaryIcon}>⏳</Text>
                <Text style={styles.cardNumber}>
                  {pendingTasks}
                </Text>
                <Text style={styles.cardLabel}>
                  Pending
                </Text>
              </View>
            </View>

            {/* Productivity Message */}
            <View style={styles.welcomeCard}>
              <View style={styles.welcomeIcon}>
                <Text style={styles.welcomeEmoji}>🚀</Text>
              </View>

              <View style={styles.welcomeContent}>
                <Text style={styles.welcome}>
                  Stay on Track!
                </Text>
                <Text style={styles.description}>
                  Break your goals into smaller tasks and
                  accomplish them one step at a time.
                </Text>
              </View>
            </View>

            {/* Add Task */}
            <View style={styles.addTaskSection}>
              <Text style={styles.sectionTitle}>
                Create a Task
              </Text>
              <AddTaskForm onAddTask={handleAddTask} />
            </View>

            {/* Task List */}
            <View style={styles.taskSection}>
              <Text style={styles.sectionTitle}>
                My Activities
              </Text>

              <Text style={styles.sectionSubtitle}>
                Manage and track your activities.
              </Text>

              {/* Search */}
              <TextInput
                style={styles.searchInput}
                placeholder="🔍  Search your tasks..."
                placeholderTextColor="#999999"
                value={searchText}
                onChangeText={setSearchText}
              />

              {/* Categories */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.filterContainer}
              >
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
              </ScrollView>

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
                        ? 'Try another search term.'
                        : 'Try selecting another category.'}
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

            <Text style={styles.footer}>
              Student Task Manager • Stay Productive
            </Text>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6FC',
  },
  scrollContent: {
    paddingBottom: 30,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    color: '#777777',
  },
  header: {
    backgroundColor: '#20264F',
    paddingHorizontal: 24,
    paddingTop: 25,
    paddingBottom: 35,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerLabel: {
    color: '#AEB8F5',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 10,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#D0D4EA',
    marginTop: 7,
  },
  profile: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#5264D8',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#8793EA',
  },
  profileText: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
  },
  content: {
    paddingHorizontal: 20,
    marginTop: 25,
  },
  headingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#20264F',
  },
  subtitle: {
    fontSize: 12,
    color: '#85899D',
    marginTop: 5,
  },
  dateBadge: {
    backgroundColor: '#E8EBFF',
    color: '#5264D8',
    fontSize: 10,
    fontWeight: 'bold',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    overflow: 'hidden',
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 18,
    elevation: 3,
    marginBottom: 28,
  },
  progressTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  progressLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#85899D',
    letterSpacing: 1,
  },
  progressTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#20264F',
    marginTop: 7,
  },
  progressCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#E8EBFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressPercentage: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#5264D8',
  },
  progressTrack: {
    height: 10,
    backgroundColor: '#ECEEF5',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: 10,
    backgroundColor: '#5264D8',
    borderRadius: 10,
  },
  progressDescription: {
    fontSize: 12,
    color: '#85899D',
    marginTop: 12,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#20264F',
  },
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    marginBottom: 25,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    width: '31%',
    paddingVertical: 18,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 2,
  },
  summaryIcon: {
    fontSize: 20,
    marginBottom: 8,
  },
  cardNumber: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#292D5E',
  },
  cardLabel: {
    fontSize: 10,
    color: '#85899D',
    marginTop: 6,
  },
  welcomeCard: {
    backgroundColor: '#292D5E',
    padding: 20,
    borderRadius: 17,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  welcomeIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#414A87',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  welcomeEmoji: {
    fontSize: 24,
  },
  welcomeContent: {
    flex: 1,
  },
  welcome: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  description: {
    fontSize: 12,
    color: '#D0D4EA',
    marginTop: 6,
    lineHeight: 19,
  },
  addTaskSection: {
    marginBottom: 30,
  },
  taskSection: {
    marginTop: 5,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#85899D',
    marginTop: 5,
    marginBottom: 15,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    fontSize: 13,
    borderWidth: 1,
    borderColor: '#E7E9F1',
    marginBottom: 15,
  },
  filterContainer: {
    gap: 9,
    paddingBottom: 15,
  },
  filterButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    paddingHorizontal: 17,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E7E9F1',
  },
  selectedFilter: {
    backgroundColor: '#292D5E',
    borderColor: '#292D5E',
  },
  filterText: {
    fontSize: 12,
    color: '#666B80',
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
  },
  emptyIcon: {
    fontSize: 42,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#292D5E',
    textAlign: 'center',
  },
  emptyDescription: {
    fontSize: 12,
    color: '#888888',
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 8,
  },
  footer: {
    textAlign: 'center',
    color: '#A0A3B2',
    fontSize: 11,
    marginTop: 30,
    marginBottom: 10,
  },
});
