import React from 'react';
import { Platform, SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { MobileSchoolProvider, useMobileSchool } from './src/context/MobileSchoolContext';
import LoginScreen from './src/screens/LoginScreen';
import ParentPortalScreen from './src/screens/ParentPortalScreen';
import ManagerPortalScreen from './src/screens/ManagerPortalScreen';
import LeadershipPortalScreen from './src/screens/LeadershipPortalScreen';
import TeacherPortalScreen from './src/screens/TeacherPortalScreen';
import TransportPortalScreen from './src/screens/TransportPortalScreen';
import PeonPortalScreen from './src/screens/PeonPortalScreen';
import { COLORS } from './src/theme/colors';

function AppShell() {
  const { currentUser, toast } = useMobileSchool();

  const renderRoleScreen = () => {
    if (!currentUser) return <LoginScreen />;
    switch (currentUser.role) {
      case 'parent':
        return <ParentPortalScreen />;
      case 'manager':
        return <ManagerPortalScreen />;
      case 'principal':
      case 'vice_principal':
        return <LeadershipPortalScreen />;
      case 'class_teacher':
      case 'subject_teacher':
        return <TeacherPortalScreen />;
      case 'transport_incharge':
        return <TransportPortalScreen />;
      case 'peon':
        return <PeonPortalScreen />;
      default:
        return <LoginScreen />;
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.dark} />
      <View style={styles.container}>{renderRoleScreen()}</View>
      {toast && (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{toast.message}</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <MobileSchoolProvider>
      <AppShell />
    </MobileSchoolProvider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.dark,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0,
  },
  container: { flex: 1, backgroundColor: COLORS.bg },
  toast: {
    position: 'absolute',
    bottom: 72,
    left: 16,
    right: 16,
    backgroundColor: COLORS.dark,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderWidth: 1,
    borderColor: '#334155',
  },
  toastText: { color: '#ffffff', fontSize: 12, fontWeight: '700', textAlign: 'center' },
});
