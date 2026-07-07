import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { coursesData } from '../data/dummyData';

export default function SummaryScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.headerTitle}>Mata Kuliah Semester Ini</Text>
      
      {coursesData.map((course) => (
        <View key={course.id} style={styles.card}>
          <Text style={styles.courseName}>{course.nama}</Text>
          <Text style={styles.courseDetail}>
            {course.kode} - {course.sks} SKS - {course.dosen}
          </Text>
        </View>
      ))}
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8EDF2',
    padding: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3947',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    borderLeftWidth: 5,
    borderLeftColor: '#C2A56D',
    shadowColor: '#2C3947',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  courseName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3947',
    marginBottom: 5,
  },
  courseDetail: {
    fontSize: 13,
    color: '#547A95',
    fontWeight: '500',
  },
});