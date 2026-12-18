import React, { useState } from 'react';
import { Linking, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import MobileHeader from '../components/MobileHeader';
import { useMobileSchool } from '../context/MobileSchoolContext';
import { COLORS } from '../theme/colors';

export default function TransportPortalScreen() {
  const { data, updateTransportTripStatus } = useMobileSchool();
  const [delayNote, setDelayNote] = useState({});

  return (
    <View style={styles.root}>
      <MobileHeader
        title="Transport Field Ops App"
        subtitle="Update Live Bus Trip Status & Notify Parents"
      />
      <ScrollView style={styles.body} contentContainerStyle={styles.content}>
        {data.transportRoutes.map((route) => {
          const riders = data.students.filter((s) => s.transportRouteId === route.id);
          const isDelayed = (route.tripStatus || '').toLowerCase().includes('delayed');
          return (
            <View key={route.id} style={styles.card}>
              <View style={styles.rowBetween}>
                <Text style={styles.routeTag}>{route.routeNo} • {route.vehicleNo}</Text>
                <TouchableOpacity
                  style={styles.callBtn}
                  onPress={() => Linking.openURL(`tel:${route.driverPhone}`)}
                >
                  <Text style={styles.callText}>Call Driver</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.cardTitle}>{route.routeName}</Text>
              <Text style={styles.rowSub}>
                Driver: {route.driverName} • Riders: {riders.length} Students
              </Text>

              <View style={[styles.statusBox, isDelayed && { backgroundColor: COLORS.roseLight }]}>
                <Text style={[styles.statusText, isDelayed && { color: COLORS.rose }]}>
                  Status: {route.tripStatus}
                </Text>
                {route.delayAlert ? <Text style={styles.delayNote}>{route.delayAlert}</Text> : null}
              </View>

              <View style={styles.btnRow}>
                <TouchableOpacity
                  style={[styles.btn, { backgroundColor: COLORS.dark }]}
                  onPress={() => updateTransportTripStatus(route.id, 'On Route (Pickup)', '')}
                >
                  <Text style={styles.btnText}>Start Trip</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.btn, { backgroundColor: COLORS.emerald }]}
                  onPress={() => updateTransportTripStatus(route.id, 'Completed Safely', '')}
                >
                  <Text style={styles.btnText}>Completed</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.delayRow}>
                <TextInput
                  style={[styles.input, { flex: 1 }]}
                  value={delayNote[route.id] || ''}
                  onChangeText={(v) => setDelayNote({ ...delayNote, [route.id]: v })}
                  placeholder="Delay message for parents..."
                />
                <TouchableOpacity
                  style={styles.alertBtn}
                  onPress={() =>
                    updateTransportTripStatus(
                      route.id,
                      'Delayed (Alert Sent)',
                      delayNote[route.id] || '10 mins traffic delay.'
                    )
                  }
                >
                  <Text style={styles.btnText}>Alert</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  body: { flex: 1 },
  content: { padding: 14, gap: 12, paddingBottom: 30 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 15, borderWidth: 1, borderColor: COLORS.border, gap: 8 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  routeTag: { backgroundColor: COLORS.primaryLight, color: COLORS.primary, fontSize: 10, fontWeight: '800', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  callBtn: { backgroundColor: COLORS.emeraldLight, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5 },
  callText: { color: COLORS.emerald, fontSize: 11, fontWeight: '800' },
  cardTitle: { fontSize: 14, fontWeight: '800', color: COLORS.text },
  rowSub: { fontSize: 11, color: COLORS.textMuted },
  statusBox: { backgroundColor: COLORS.emeraldLight, borderRadius: 10, padding: 10 },
  statusText: { fontSize: 12, fontWeight: '800', color: COLORS.emerald },
  delayNote: { fontSize: 11, color: COLORS.rose, marginTop: 2 },
  btnRow: { flexDirection: 'row', gap: 8 },
  btn: { flex: 1, borderRadius: 10, paddingVertical: 10, alignItems: 'center' },
  delayRow: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  input: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 8, fontSize: 12 },
  alertBtn: { backgroundColor: COLORS.amber, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10 },
  btnText: { color: '#fff', fontSize: 12, fontWeight: '800' },
});

