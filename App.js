
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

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
      </View>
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
});
