import React, { useState } from 'react';
import {
  StyleSheet, Text, View, TouchableOpacity, ScrollView, ActivityIndicator, Alert, Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import BottomNav from './BottomNav';
import { SafeAreaView } from 'react-native-safe-area-context';
import { exportTransactionsCsv, exportFinancialPdf } from '@/features/export/exportApi';
import { PERIODS, periodSub, rangeFor } from '@/features/export/periods';
import { useExportPreview } from '@/features/export/useExportPreview';

const MONO = Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' });

export default function ExportFinancialScreen() {
  const router = useRouter();
  const preview = useExportPreview();
  const [selectedKey, setSelectedKey] = useState('6');
  const [format, setFormat] = useState<'pdf' | 'csv'>('pdf');
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    if (loading) return;
    const period = PERIODS.find((p) => p.key === selectedKey) ?? PERIODS[1];
    setLoading(true);
    try {
      const range = rangeFor(period);
      const result =
        format === 'pdf'
          ? await exportFinancialPdf(period.title, range)
          : await exportTransactionsCsv(range);
      if (!result.ok) Alert.alert('Export failed', result.error);
    } catch {
      Alert.alert('Export failed', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color="#0b4f8c" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Download Financial Profile</Text>
        </View>

        {/* Preview card */}
        <View style={styles.previewCard}>
          <View style={styles.thumb}>
            <View style={styles.thumbAvatar}>
              <Text style={styles.thumbAvatarText}>{preview.initials}</Text>
            </View>
            <Text style={styles.thumbBrand}>
              <Text style={{ color: '#0b4f8c' }}>TRADE</Text>
              <Text style={{ color: '#e88d2d' }}>PADI</Text>
            </Text>
            <View style={styles.thumbBars}>
              {[18, 30, 14, 26, 20].map((h, i) => (
                <View key={i} style={[styles.thumbBar, { height: h }]} />
              ))}
            </View>
          </View>

          <View style={{ flex: 1, marginLeft: 14 }}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>Financial Profile</Text>
            </View>
            <Text style={styles.previewName} numberOfLines={1}>{preview.name}</Text>
            <Text style={styles.previewSub}>
              A clear summary of your business performance, open balances and activity
            </Text>
            <View style={styles.metaRow}>
              <Ionicons name="document-text-outline" size={14} color="#4b5563" />
              <Text style={styles.metaText}>Summary report</Text>
            </View>
            <View style={styles.metaRow}>
              <Ionicons name="clipboard-outline" size={14} color="#4b5563" />
              <Text style={styles.metaText}>Includes a data note</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionHeader}>Download Options</Text>

        <View style={styles.optionsPanel}>
          <Text style={styles.groupLabel}>REPORTING PERIOD</Text>
          {PERIODS.map((item) => {
            const selected = selectedKey === item.key;
            return (
              <TouchableOpacity
                key={item.key}
                style={[styles.option, selected && styles.optionSelected]}
                onPress={() => setSelectedKey(item.key)}
                disabled={loading}
              >
                <View style={[styles.radio, selected && styles.radioSelected]}>
                  {selected && <View style={styles.radioDot} />}
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.optionTitleRow}>
                    <Text style={styles.optionTitle}>{item.title}</Text>
                    {item.rec && (
                      <View style={styles.recBadge}>
                        <Text style={styles.recText}>Recommended</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.optionSub}>{periodSub(item)}</Text>
                </View>
              </TouchableOpacity>
            );
          })}

          <Text style={[styles.groupLabel, { marginTop: 12 }]}>FILE FORMAT</Text>
          {[
            { key: 'pdf' as const, title: 'PDF report', sub: 'Easy to read and share' },
            { key: 'csv' as const, title: 'CSV spreadsheet', sub: 'Best for detailed analysis' },
          ].map((item) => {
            const selected = format === item.key;
            return (
              <TouchableOpacity
                key={item.key}
                style={[styles.option, selected && styles.optionSelected]}
                onPress={() => setFormat(item.key)}
                disabled={loading}
              >
                <View style={[styles.radio, selected && styles.radioSelected]}>
                  {selected && <View style={styles.radioDot} />}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.optionTitle}>{item.title}</Text>
                  <Text style={styles.optionSub}>{item.sub}</Text>
                </View>
              </TouchableOpacity>
            );
          })}

          <TouchableOpacity
            style={[styles.downloadBtn, loading && { opacity: 0.7 }]}
            onPress={handleDownload}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.downloadBtnText}>Download Profile</Text>
            )}
          </TouchableOpacity>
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
  previewCard: { flexDirection: 'row', backgroundColor: '#ffffff', borderRadius: 22, padding: 14, borderWidth: 1, borderColor: '#e5e7eb', marginBottom: 20 },
  thumb: { width: 96, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', alignItems: 'center', paddingVertical: 10, backgroundColor: '#ffffff' },
  thumbAvatar: { width: 46, height: 46, borderRadius: 12, backgroundColor: '#fed7aa', justifyContent: 'center', alignItems: 'center' },
  thumbAvatarText: { fontSize: 18, fontWeight: '800', color: '#c2410c' },
  thumbBrand: { fontSize: 10, fontWeight: '900', marginTop: 6, marginBottom: 6 },
  thumbBars: { flexDirection: 'row', alignItems: 'flex-end', gap: 3, height: 34, backgroundColor: '#e0f2fe', borderRadius: 8, paddingHorizontal: 8, paddingBottom: 4, width: 76, justifyContent: 'center' },
  thumbBar: { width: 7, backgroundColor: '#0b4f8c', borderRadius: 2 },
  tag: { alignSelf: 'flex-start', backgroundColor: '#d1fae5', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, marginBottom: 6 },
  tagText: { fontSize: 11, color: '#0f766e', fontFamily: MONO, fontWeight: '700' },
  previewName: { fontSize: 17, fontWeight: '800', color: '#1f2937', marginBottom: 4 },
  previewSub: { fontSize: 12, color: '#6b7280', lineHeight: 17, marginBottom: 8 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  metaText: { fontSize: 12, color: '#4b5563', fontWeight: '600' },
  sectionHeader: { fontSize: 17, fontWeight: '800', color: '#0b4f8c', marginBottom: 10 },
  optionsPanel: { backgroundColor: '#ffffff', borderRadius: 22, padding: 14, borderWidth: 1, borderColor: '#e5e7eb' },
  groupLabel: { fontSize: 11, fontFamily: MONO, fontWeight: '700', color: '#0d9488', letterSpacing: 1, marginBottom: 8 },
  option: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 14, padding: 14, marginBottom: 10, backgroundColor: '#ffffff' },
  optionSelected: { borderColor: '#0d9488', backgroundColor: '#e7f5f3' },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#0b4f8c', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  radioSelected: { borderColor: '#0b4f8c' },
  radioDot: { width: 11, height: 11, borderRadius: 6, backgroundColor: '#0b4f8c' },
  optionTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  optionTitle: { fontSize: 15, fontWeight: '800', color: '#1f2937' },
  optionSub: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  recBadge: { backgroundColor: '#ccfbf1', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  recText: { fontSize: 10, fontWeight: '700', color: '#0f766e' },
  downloadBtn: { backgroundColor: '#0b4f8c', height: 52, borderRadius: 26, justifyContent: 'center', alignItems: 'center', marginTop: 8 },
  downloadBtnText: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
});