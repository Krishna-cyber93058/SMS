import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS } from '../theme/colors';
import { useMobileSchool } from '../context/MobileSchoolContext';

export default function LoginScreen() {
  const { data, loginWithCredentials, loginAsRole } = useMobileSchool();
  const [username, setUsername] = useState('parent@schoolerp.edu.in');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [showWebRoles, setShowWebRoles] = useState(false);

  const handleLogin = () => {
    setError('');
    const res = loginWithCredentials(username, password);
    if (!res.ok) setError(res.error);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Hero Header */}
      <View style={styles.hero}>
        <View style={styles.heroBadge}>
          <Text style={styles.heroBadgeText}>ANDROID MOBILE APP • UP & INDIAN SCHOOL ERP</Text>
        </View>
        <Text style={styles.heroTitle}>{data.schoolProfile.systemName}</Text>
        <Text style={styles.heroSchool}>
          {data.schoolProfile.schoolName}, {data.schoolProfile.city}
        </Text>
        <Text style={styles.heroMeta}>
          Session {data.activeSession} • {data.schoolProfile.board} • UDISE: {data.schoolProfile.udiseCode}
        </Text>
      </View>

      {/* Credentials Form */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Sign In with Credentials</Text>
        <Text style={styles.cardSub}>Demo password for all accounts: password123</Text>

        <Text style={styles.label}>School Email / ID</Text>
        <TextInput
          style={styles.input}
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          placeholder="parent@schoolerp.edu.in"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="password123"
        />

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <TouchableOpacity style={styles.primaryBtn} onPress={handleLogin}>
          <Text style={styles.primaryBtnText}>Sign In →</Text>
        </TouchableOpacity>
      </View>

      {/* 8 Mobile-Enabled One-Click Role Cards */}
      <View style={styles.card}>
        <View style={styles.rowBetween}>
          <Text style={styles.cardTitle}>Mobile App Logins (8 Roles)</Text>
          <Text style={styles.instantBadge}>1-Tap Demo</Text>
        </View>
        <Text style={styles.cardSub}>
          Parent, Top Management, Principal, Vice Principal, Teachers, Transport & Peon
        </Text>

        <View style={styles.roleList}>
          {data.mobileAccounts.map((acc) => (
            <TouchableOpacity
              key={acc.role}
              style={styles.roleCard}
              onPress={() => loginAsRole(acc.role)}
            >
              <View style={[styles.avatar, { backgroundColor: acc.color }]}>
                <Text style={styles.avatarText}>
                  {acc.label
                    .split(' ')
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join('')}
                </Text>
              </View>
              <View style={styles.roleInfo}>
                <View style={styles.rowBetween}>
                  <Text style={styles.roleLabel}>{acc.label}</Text>
                  <View style={styles.platformChip}>
                    <Text style={styles.platformChipText}>{acc.badge}</Text>
                  </View>
                </View>
                <Text style={styles.roleSub}>{acc.subtitle}</Text>
                <Text style={styles.roleUser}>{acc.username}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Web-Only Desk Roles Info */}
      <View style={styles.card}>
        <TouchableOpacity
          style={styles.rowBetween}
          onPress={() => setShowWebRoles(!showWebRoles)}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>Web-Primary Office Roles (6 Roles)</Text>
            <Text style={styles.cardSub}>
              Tap to view why Clerk, Accountant, Exam, Lab & Library run on Web Portal
            </Text>
          </View>
          <Text style={styles.toggleLink}>{showWebRoles ? 'Hide ▲' : 'View ▼'}</Text>
        </TouchableOpacity>

        {showWebRoles && (
          <View style={styles.webRoleList}>
            {data.webOnlyRolesInfo.map((item) => (
              <View key={item.role} style={styles.webRoleRow}>
                <Text style={styles.webRoleName}>• {item.role}</Text>
                <Text style={styles.webRoleReason}>{item.reason}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16, paddingBottom: 40, gap: 14 },
  hero: {
    backgroundColor: COLORS.dark,
    borderRadius: 18,
    padding: 18,
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(234, 88, 12, 0.25)',
    borderRadius: 99,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  heroBadgeText: { color: '#fdba74', fontSize: 10, fontWeight: '800' },
  heroTitle: { color: '#ffffff', fontSize: 22, fontWeight: '800', marginTop: 10 },
  heroSchool: { color: '#f8fafc', fontSize: 13, fontWeight: '600', marginTop: 4 },
  heroMeta: { color: '#94a3b8', fontSize: 11, marginTop: 4 },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardTitle: { fontSize: 15, fontWeight: '800', color: COLORS.text },
  cardSub: { fontSize: 11, color: COLORS.textMuted, marginTop: 2, marginBottom: 10 },
  label: { fontSize: 11, fontWeight: '700', color: COLORS.text, marginTop: 8 },
  input: {
    backgroundColor: COLORS.bg,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    marginTop: 4,
  },
  errorText: { color: COLORS.rose, fontSize: 11, fontWeight: '600', marginTop: 8 },
  primaryBtn: {
    backgroundColor: COLORS.dark,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 14,
  },
  primaryBtnText: { color: '#ffffff', fontSize: 13, fontWeight: '800' },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  instantBadge: {
    backgroundColor: COLORS.emeraldLight,
    color: COLORS.emerald,
    fontSize: 10,
    fontWeight: '800',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 99,
  },
  roleList: { gap: 10 },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 12,
    backgroundColor: '#fafafa',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#ffffff', fontSize: 13, fontWeight: '800' },
  roleInfo: { flex: 1 },
  roleLabel: { fontSize: 13, fontWeight: '800', color: COLORS.text },
  platformChip: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  platformChipText: { color: COLORS.primary, fontSize: 9, fontWeight: '800' },
  roleSub: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  roleUser: { fontSize: 10, color: COLORS.textLight, marginTop: 1 },
  toggleLink: { color: COLORS.primary, fontSize: 12, fontWeight: '700' },
  webRoleList: { marginTop: 10, gap: 8, borderTopWidth: 1, borderTopColor: COLORS.border, paddingTop: 10 },
  webRoleRow: { gap: 2 },
  webRoleName: { fontSize: 12, fontWeight: '700', color: COLORS.text },
  webRoleReason: { fontSize: 11, color: COLORS.textMuted, paddingLeft: 10 },
});

