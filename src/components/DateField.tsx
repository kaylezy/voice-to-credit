import React, { useState } from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import DateTimePicker, { DateTimePickerChangeEvent } from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  value: string; // "Today", "" , "DD/MM/YYYY" or "YYYY-MM-DD"
  onChange: (value: string) => void;
  placeholder?: string;
  allowToday?: boolean; // true: picking today stores "Today"
  optional?: boolean; // shows a clear button when a date is set
  minimumDate?: Date;
  maximumDate?: Date;
};

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function parseDraftDate(v: string): Date {
  const text = (v ?? '').trim();

  // 2026-11-24 (dates coming from a saved transaction)
  const iso = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (iso) {
    const d = new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
    if (!Number.isNaN(d.getTime())) return d;
  }

  // 24/11/2026 (dates picked in this field)
  const m = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) {
    const d = new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
    if (!Number.isNaN(d.getTime())) return d;
  }
  return new Date(); // "Today", empty or anything unrecognised
}

function toDraftDate(d: Date, allowToday: boolean): string {
  if (allowToday && isSameDay(d, new Date())) return 'Today';
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  return `${day}/${month}/${d.getFullYear()}`;
}

// What the field shows: always "Today" or DD/MM/YYYY, whichever format is stored
function displayValue(v: string, allowToday: boolean): string {
  const t = (v ?? '').trim();
  if (!t) return '';
  if (/^today$/i.test(t)) return 'Today';
  return toDraftDate(parseDraftDate(t), allowToday);
}

export default function DateField({
  value,
  onChange,
  placeholder = 'Select date',
  allowToday = false,
  optional = false,
  minimumDate,
  maximumDate,
}: Props) {
  const [show, setShow] = useState(false);
  const hasValue = (value ?? '').trim().length > 0;

  // Fires when the user picks a date.
  const handleValueChange = (_event: DateTimePickerChangeEvent, selected: Date) => {
    if (Platform.OS === 'android') setShow(false);
    onChange(toDraftDate(selected, allowToday));
  };

  // Fires when the user cancels the picker without picking.
  const handleDismiss = () => {
    if (Platform.OS === 'android') setShow(false);
  };

  return (
    <View>
      <TouchableOpacity style={styles.field} activeOpacity={0.8} onPress={() => setShow(true)}>
        <Text style={[styles.value, !hasValue && styles.placeholder]}>
          {hasValue ? displayValue(value, allowToday) : placeholder}
        </Text>
        <View style={styles.icons}>
          {optional && hasValue ? (
            <TouchableOpacity onPress={() => onChange('')} hitSlop={10} accessibilityLabel="Clear date">
              <Ionicons name="close-circle" size={18} color="#9ca3af" />
            </TouchableOpacity>
          ) : null}
          <Ionicons name="calendar-outline" size={18} color="#6b7280" />
        </View>
      </TouchableOpacity>

      {show && (
        <View>
          <DateTimePicker
            value={hasValue ? parseDraftDate(value) : new Date()}
            mode="date"
            display={Platform.OS === 'ios' ? 'inline' : 'default'}
            onValueChange={handleValueChange}
            onDismiss={handleDismiss}
            minimumDate={minimumDate}
            maximumDate={maximumDate}
          />
          {Platform.OS === 'ios' && (
            <TouchableOpacity style={styles.done} onPress={() => setShow(false)}>
              <Text style={styles.doneText}>Done</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
  },
  value: { fontSize: 14, color: '#1f2937' },
  placeholder: { color: '#9ca3af' },
  icons: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  done: { alignSelf: 'flex-end', paddingVertical: 8, paddingHorizontal: 12 },
  doneText: { color: '#0b4f8c', fontWeight: '700', fontSize: 15 },
});