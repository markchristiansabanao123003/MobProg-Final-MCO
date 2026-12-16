
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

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
              <Text style={styles.cardNumber}>12</Text>
              <Text style={styles.cardLabel}>Total Tasks</Text>
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.cardNumber}>5</Text>
              <Text style={styles.cardLabel}>Completed</Text>
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.cardNumber}>7</Text>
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

          {/* Task List Section */}
          <View style={styles.taskSection}>
            <Text style={styles.sectionTitle}>My Activities</Text>
            <Text style={styles.sectionSubtitle}>
              Your upcoming academic activities
            </Text>

            {/* Task 1 */}
            <View style={styles.taskCard}>
              <View style={styles.taskInfo}>
                <Text style={styles.taskTitle}>
                  Mathematics Assignment
                </Text>
                <Text style={styles.taskCategory}>
                  School • Assignment
                </Text>
              </View>
              <Text style={styles.pending}>Pending</Text>
            </View>

            {/* Task 2 */}
            <View style={styles.taskCard}>
              <View style={styles.taskInfo}>
                <Text style={styles.taskTitle}>
                  Programming Quiz
                </Text>
                <Text style={styles.taskCategory}>
                  School • Quiz
                </Text>
              </View>
              <Text style={styles.pending}>Pending</Text>
            </View>

            {/* Task 3 */}
            <View style={styles.taskCard}>
              <View style={styles.taskInfo}>
                <Text style={styles.taskTitle}>
                  Mobile Programming Project
                </Text>
                <Text style={styles.taskCategory}>
                  Projects • Activity
                </Text>
              </View>
              <Text style={styles.completed}>Completed</Text>
            </View>

          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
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
    paddingVertical: 20,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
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
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
  },
  welcome: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#292D5E',
  },
  description: {
    fontSize: 14,
    color: '#777777',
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
  pending: {
    color: '#D99020',
    fontSize: 11,
    fontWeight: 'bold',
  },
  completed: {
    color: '#269B63',
    fontSize: 11,
    fontWeight: 'bold',
  },
});
