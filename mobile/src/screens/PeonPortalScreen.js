import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MobileHeader from '../components/MobileHeader';
import BottomTabs from '../components/BottomTabs';
import { useMobileSchool } from '../context/MobileSchoolContext';
import { COLORS } from '../theme/colors';

const TABS = [
  { id: 'tasks', label: 'Tasks', icon: '📋' },
  { id: 'bells', label: 'Bells', icon: '🔔' },
  { id: 'checklist', label: 'Campus', icon: '✓' },
];

export default function PeonPortalScreen() {
  const { data, updatePeonTaskStatus, togglePeonChecklist } = useMobileSchool();
  const [tab, setTab] = useState('tasks');
  const activeKey = data.bellTimings.activeSeason === 'Summer' ? 'summer' : 'winter';
  const bellCfg = data.bellTimings[activeKey];

  return (
    <View style={styles.root}>
      <MobileHeader
        title="Peon & Support Duty App"
        subtitle={`${bellCfg.label} • Circulars & Campus Checks`}
      />

      <ScrollView style={styles.body} contentContainerStyle={styles.content}>
        {tab === 'tasks' && (
          <>
            {data.peonTasks.map((t) => (
              <View key={t.id} style={styles.card}>
                <View style={styles.rowBetween}>
                  <Text style={styles.priorityTag}>{t.priority} • Due {t.dueTime}</Text>
                  <Text style={styles.statusTag}>{t.status}</Text>
                </View>
                <Text style={styles.cardTitle}>{t.title}</Text>
                <Text style={styles.rowSub}>From: {t.assignedBy} • Location: {t.location}</Text>
                {t.status !== 'Completed' && (
                  <View style={styles.btnRow}>
                    {t.status === 'Pending' && (
                      <TouchableOpacity
                        style={[styles.btn, { backgroundColor: COLORS.amber }]}
                        onPress={() => updatePeonTaskStatus(t.id, 'In Progress')}
                      >
                        <Text style={styles.btnText}>Start Task</Text>
                      </TouchableOpacity>
                    )}
                    <TouchableOpacity
                      style={[styles.btn, { backgroundColor: COLORS.emerald }]}
                      onPress={() => updatePeonTaskStatus(t.id, 'Completed')}
                    >
                      <Text style={styles.btnText}>Mark Delivered ✓</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            ))}
          </>
        )}

        {tab === 'bells' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>School Bell Schedule ({bellCfg.label})</Text>
            <View style={styles.bellRow}>
              <Text style={styles.rowTitle}>Morning Assembly</Text>
              <Text style={styles.bellTime}>{bellCfg.assembly}</Text>
            </View>
            {bellCfg.periods.map((p) => (
              <View key={p.period} style={styles.bellRow}>
                <Text style={styles.rowTitle}>Period {p.period}</Text>
                <Text style={styles.bellTime}>{p.time}</Text>
              </View>
            ))}
            <View style={[styles.bellRow, { backgroundColor: COLORS.emeraldLight, paddingHorizontal: 8, borderRadius: 8 }]}>
              <Text style={[styles.rowTitle, { color: COLORS.emerald }]}>Lunch Break</Text>
              <Text style={[styles.bellTime, { color: COLORS.emerald }]}>{bellCfg.lunch}</Text>
            </View>
          </View>
        )}

        {tab === 'checklist' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Daily Campus Readiness Checklist</Text>
            {data.peonChecklist.map((chk) => (
              <TouchableOpacity
                key={chk.id}
                style={styles.chkRow}
                onPress={() => togglePeonChecklist(chk.id)}
              >
                <View style={[styles.chkBox, chk.done && styles.chkBoxDone]}>
                  <Text style={{ color: '#fff', fontWeight: '800', fontSize: 12 }}>
                    {chk.done ? '✓' : ''}
                  </Text>
                </View>
                <Text style={[styles.rowTitle, { flex: 1 }, chk.done && { textDecorationLine: 'line-through', color: COLORS.textLight }]}>
                  {chk.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>

      <BottomTabs tabs={TABS} activeTab={tab} onChange={setTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  body: { flex: 1 },
  content: { padding: 14, gap: 12, paddingBottom: 30 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 15, borderWidth: 1, borderColor: COLORS.border, gap: 8 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  priorityTag: { backgroundColor: COLORS.primaryLight, color: COLORS.primary, fontSize: 10, fontWeight: '800', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  statusTag: { fontSize: 11, fontWeight: '800', color: COLORS.emerald },
  cardTitle: { fontSize: 14, fontWeight: '800', color: COLORS.text },
  rowTitle: { fontSize: 12, fontWeight: '700', color: COLORS.text },
  rowSub: { fontSize: 11, color: COLORS.textMuted },
  btnRow: { flexDirection: 'row', gap: 8, marginTop: 4 },
  btn: { flex: 1, borderRadius: 10, paddingVertical: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 12, fontWeight: '800' },
  bellRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderTopWidth: 1, borderTopColor: '#f1f5f9' },
  bellTime: { fontSize: 12, fontWeight: '700', color: COLORS.primary },
  chkRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8, borderTopWidth: 1, borderTopColor: '#f1f5f9' },
  chkBox: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center' },
  chkBoxDone: { backgroundColor: COLORS.emerald, borderColor: COLORS.emerald },
});

