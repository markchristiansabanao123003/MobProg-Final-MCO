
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

      <View style={styles.header}>
        <Text style={styles.title}>My Tasks</Text>
        <Text style={styles.subtitle}>
          Organize your day, one task at a time.
        </Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.welcome}>
          Welcome to Student Task Manager!
        </Text>

        <Text style={styles.description}>
          Manage your school activities and stay productive.
        </Text>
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
    padding: 25,
    paddingTop: 35,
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
  content: {
    margin: 20,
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
