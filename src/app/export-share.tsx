import React, { useState } from 'react';
import {
  StyleSheet, Text, View, TouchableOpacity, ScrollView, TextInput, ActivityIndicator, Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import BottomNav from './BottomNav';
import { SafeAreaView } from 'react-native-safe-area-context';
import { exportFinancialPdf, emailFinancialPdf } from '@/features/export/exportApi';
import { PERIODS, periodSub, rangeFor } from '@/features/export/periods';
import { useExportPreview } from '@/features/export/useExportPreview';
import { formatNaira } from '@/features/transactions';

const PERIOD = PERIODS[1]; // last 6 months

export default function ExportShareScreen() {
  const router = useRouter();
  const preview = useExportPreview();
  const [tab, setTab] = useState<'email' | 'share'>('email');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    if (loading) return;
    if (tab === 'email' && !/^\S+@\S+\.\S+$/.test(email.trim())) {
      Alert.alert('Check the email address', 'Enter a valid email address.');
      return;
    }
    setLoading(true);
    try {
      const range = rangeFor(PERIOD);
      const result =
        tab === 'email'
          ? await emailFinancialPdf(email.trim(), message.trim(), PERIOD.title, range)
          : await exportFinancialPdf(PERIOD.title, range);
      if (!result.ok) Alert.alert('Could not export', result.error);
    } catch {
      Alert.alert('Could not export', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color="#0b4f8c" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Export Financial Profile</Text>
        </View>

        <Text style={styles.label}>Preview</Text>
        <View style={styles.previewWrap}>
          <View style={styles.previewTop}>
            <View style={styles.brandRow}>
              <Text style={styles.brandTrade}>TRADE</Text>
              <Text style={styles.brandPadi}>PADI</Text>
            </View>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{preview.initials}</Text>
            </View>
            <Text style={styles.bizName} numberOfLines={1}>{preview.name}</Text>
            {!!preview.sub && <Text style={styles.bizSub}>{preview.sub}</Text>}
            <View style={styles.divider} />
            <View style={styles.statsRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.statLabel}>Est. gross profit</Text>
                <Text style={styles.statValue}>
                  {preview.grossProfit === null ? '—' : formatNaira(preview.grossProfit)}
                </Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.statLabel}>Transactions</Text>
                <Text style={styles.statValueBig}>{preview.count === null ? '—' : preview.count}</Text>
              </View>
            </View>
          </View>
          <View style={styles.previewBottom}>
            <Text style={styles.perfLabel}>Business Performance</Text>
            <Text style={styles.perfValue}>{periodSub(PERIOD)}</Text>
          </View>
        </View>

        <Text style={styles.methodTitle}>Method</Text>
        <Text style={styles.methodSub}>Where are you exporting to?</Text>

        <View style={styles.panel}>
          <View style={styles.tabRow}>
            <TouchableOpacity style={[styles.tab, tab === 'email' && styles.tabActive]} onPress={() => setTab('email')}>
              <Ionicons name="mail-outline" size={16} color={tab === 'email' ? '#0b4f8c' : '#6b7280'} />
              <Text style={[styles.tabText, tab === 'email' && styles.tabTextActive]}>Email</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.tab, tab === 'share' && styles.tabActive]} onPress={() => setTab('share')}>
              <Ionicons name="share-social-outline" size={16} color={tab === 'share' ? '#0b4f8c' : '#6b7280'} />
              <Text style={[styles.tabText, tab === 'share' && styles.tabTextActive]}>Share file</Text>
            </TouchableOpacity>
          </View>

          {tab === 'email' ? (
            <>
              <Text style={styles.fieldLabel}>Email address</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter email address"
                placeholderTextColor="#9ca3af"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
              <Text style={styles.fieldLabel}>Description</Text>
              <TextInput
                style={styles.textArea}
                placeholder="Type your message"
                placeholderTextColor="#9ca3af"
                value={message}
                onChangeText={setMessage}
                multiline
                maxLength={500}
              />
            </>
          ) : (
            <Text style={styles.shareHelp}>
              Your financial profile is prepared as a PDF. Then choose how to send it: WhatsApp, Google Drive, email or any app on your phone.
            </Text>
          )}

          <View style={styles.infoBox}>
            <Ionicons name="lock-closed-outline" size={20} color="#0d9488" style={{ marginRight: 10 }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.infoTitle}>View only</Text>
              <Text style={styles.infoText}>
                The recipient gets a PDF copy and cannot edit your transaction records.
              </Text>
            </View>
          </View>

          <TouchableOpacity style={[styles.actionBtn, loading && { opacity: 0.7 }]} onPress={handleExport} disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.actionBtnText}>
                {tab === 'email' ? 'Export Financial Profile' : 'Share Financial Profile'}
              </Text>
            )}
          </TouchableOpacity>
          {tab === 'email' && (
            <Text style={styles.footnote}>
              Your email app opens with the PDF attached. Tap Send there to finish.
            </Text>
          )}
        </View>
      </ScrollView>
      <BottomNav />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  scroll: { paddingHorizontal: 18, paddingTop: 10, paddingBottom: 90 },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  backBtn: { width: 36, height: 36, justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '800', color: '#0b4f8c', marginLeft: 6 },
  label: { fontSize: 14, fontWeight: '800', color: '#0b4f8c', marginBottom: 8 },
  previewWrap: { borderRadius: 24, overflow: 'hidden', borderWidth: 1, borderColor: '#e5e7eb', backgroundColor: '#ffffff', marginBottom: 22 },
  previewTop: { backgroundColor: '#0b4f8c', padding: 18 },
  brandRow: { flexDirection: 'row', marginBottom: 10 },
  brandTrade: { color: '#ffffff', fontSize: 20, fontWeight: '900' },
  brandPadi: { color: '#e88d2d', fontSize: 20, fontWeight: '900' },
  avatar: { alignSelf: 'center', width: 70, height: 70, borderRadius: 18, backgroundColor: '#fed7aa', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  avatarText: { fontSize: 26, fontWeight: '800', color: '#e88d2d' },
  bizName: { color: '#ffffff', fontSize: 28, fontWeight: '800' },
  bizSub: { color: '#dbeafe', fontSize: 13, marginTop: 6 },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.25)', marginVertical: 14 },
  statsRow: { flexDirection: 'row', alignItems: 'flex-end' },
  statLabel: { color: '#f59e0b', fontSize: 12, fontWeight: '700', marginBottom: 4 },
  statValue: { color: '#ffffff', fontSize: 20, fontWeight: '800' },
  statValueBig: { color: '#2dd4bf', fontSize: 34, fontWeight: '800' },
  previewBottom: { padding: 16 },
  perfLabel: { fontSize: 12, color: '#6b7280' },
  perfValue: { fontSize: 15, fontWeight: '800', color: '#1f2937', marginTop: 2 },
  methodTitle: { fontSize: 17, fontWeight: '800', color: '#0b4f8c' },
  methodSub: { fontSize: 13, color: '#6b7280', marginBottom: 10 },
  panel: { backgroundColor: '#ffffff', borderRadius: 22, padding: 14, borderWidth: 1, borderColor: '#e5e7eb' },
  tabRow: { flexDirection: 'row', backgroundColor: '#eef4f4', borderRadius: 14, padding: 4, marginBottom: 16 },
  tab: { flex: 1, flexDirection: 'row', gap: 6, height: 42, borderRadius: 11, justifyContent: 'center', alignItems: 'center' },
  tabActive: { backgroundColor: '#ffffff' },
  tabText: { fontSize: 14, fontWeight: '600', color: '#6b7280' },
  tabTextActive: { color: '#0b4f8c', fontWeight: '800' },
  fieldLabel: { fontSize: 14, fontWeight: '700', color: '#1f2937', marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#d9e6e6', borderRadius: 12, height: 48, paddingHorizontal: 14, fontSize: 14, color: '#1f2937', marginBottom: 16 },
  textArea: { borderWidth: 1, borderColor: '#d9e6e6', borderRadius: 12, height: 130, paddingHorizontal: 14, paddingTop: 12, fontSize: 14, color: '#1f2937', textAlignVertical: 'top', marginBottom: 16 },
  shareHelp: { fontSize: 13, color: '#4b5563', lineHeight: 19, marginBottom: 16 },
  infoBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#d9eeee', borderRadius: 14, padding: 14, marginBottom: 16 },
  infoTitle: { fontSize: 14, fontWeight: '800', color: '#1f2937', marginBottom: 2 },
  infoText: { fontSize: 12, color: '#4b5563', lineHeight: 16 },
  actionBtn: { backgroundColor: '#0b4f8c', height: 52, borderRadius: 26, justifyContent: 'center', alignItems: 'center' },
  actionBtnText: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
  footnote: { fontSize: 11, color: '#6b7280', textAlign: 'center', marginTop: 10 },
});