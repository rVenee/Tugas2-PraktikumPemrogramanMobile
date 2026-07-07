import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { meetingsData } from '../data/dummyData';

export default function MeetingsScreen() {

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.courseName}>{item.matkul} - Pertemuan {item.pertemuan}</Text>
      <Text style={styles.topicText}>{item.topik}</Text>
      <Text style={styles.dateText}>{item.tanggal}</Text>
    </View>
  );

  const renderSeparator = () => (
    <View style={styles.separator} />
  );

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <Text style={styles.headerText}>Total {meetingsData.length} Pertemuan Semester Genap</Text>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>Belum ada daftar pertemuan saat ini.</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={meetingsData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={renderSeparator}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8EDF2',
  },
  listContent: {
    padding: 20,
    paddingBottom: 40,
  },
  headerContainer: {
    backgroundColor: '#2C3947',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#2C3947',
    shadowOpacity: 0.2,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  headerText: {
    color: '#C2A56D',
    fontSize: 14,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#547A95',
  },
  courseName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#2C3947',
    marginBottom: 6,
  },
  topicText: {
    fontSize: 14,
    color: '#547A95',
    marginBottom: 8,
  },
  dateText: {
    fontSize: 12,
    color: '#C2A56D',
    fontWeight: 'bold',
  },
  separator: {
    height: 12,
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#547A95',
  },
  emptyText: {
    color: '#547A95',
    fontSize: 14,
    fontStyle: 'italic',
  },
});