import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../theme/colors';
import { useMobileSchool } from '../context/MobileSchoolContext';

export default function MobileHeader({ title, subtitle }) {
  const { currentUser, logout, resetDemoData } = useMobileSchool();

  return (
    <View style={styles.header}>
      <View style={styles.left}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {subtitle || `${currentUser?.name} • ${currentUser?.designation}`}
        </Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.resetBtn} onPress={resetDemoData}>
          <Text style={styles.resetText}>Reset</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Text style={styles.logoutText}>Switch</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: COLORS.dark,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  left: { flex: 1 },
  title: { color: '#ffffff', fontSize: 16, fontWeight: '800' },
  subtitle: { color: '#cbd5e1', fontSize: 11, marginTop: 2 },
  actions: { flexDirection: 'row', gap: 8 },
  resetBtn: {
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#334155',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  resetText: { color: '#fbbf24', fontSize: 11, fontWeight: '700' },
  logoutBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  logoutText: { color: '#ffffff', fontSize: 11, fontWeight: '700' },
});

