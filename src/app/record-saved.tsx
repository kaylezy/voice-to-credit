import React, { useCallback } from 'react';
import { BackHandler, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import BottomNav from './BottomNav';
import { SafeAreaView } from "react-native-safe-area-context";
import { useTransactionDraft } from '@/features/transactions';

export default function RecordSavedScreen() {
  const router = useRouter();
  const { savedId, reset } = useTransactionDraft();

  // Remove the record screens (and this pop-up) from the back history
  const clearFlow = () => {
    reset();
    if (router.canDismiss()) router.dismissAll();
  };

  const goDashboard = () => {
    clearFlow();
    router.replace('/dashboard');
  };

  const goLedger = () => {
    clearFlow();
    router.push('/ledger');
  };

  const goTransaction = () => {
    const id = savedId ?? '';
    clearFlow();
    router.push({ pathname: '/transaction-details', params: { id } });
  };

  // Phone Back button on this pop-up goes to the dashboard
  useFocusEffect(
    useCallback(() => {
      const sub = BackHandler.addEventListener('hardwareBackPress', () => {
        goDashboard();
        return true;
      });
      return () => sub.remove();
    }, []),
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.modalCard}>
        <TouchableOpacity style={styles.closeButton} onPress={goDashboard}>
          <Ionicons name="close" size={22} color="#0b4f8c" />
        </TouchableOpacity>

        <View style={styles.imageContainer}>
          <Ionicons name="checkmark-circle" size={80} color="#10b981" />
        </View>

        <Text style={styles.title}>Transaction saved!</Text>
        <Text style={styles.subtitle}>
          Your transaction has been saved and added to your financial records
        </Text>

        <TouchableOpacity style={styles.primaryButton} onPress={goTransaction}>
          <Text style={styles.primaryButtonText}>View Transaction</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={goLedger}>
          <Text style={styles.secondaryButtonText}>View Ledger</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.returnButton} onPress={goDashboard}>
          <Text style={styles.returnButtonText}>Return to dashboard</Text>
        </TouchableOpacity>
      </View>

      <BottomNav />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modalCard: {
    backgroundColor: '#ffffff',
    width: '100%',
    borderRadius: 28,
    padding: 24,
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
  },
  closeButton: {
    alignSelf: 'flex-end',
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    marginVertical: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0b4f8c',
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 24,
    paddingHorizontal: 10,
  },
  primaryButton: {
    backgroundColor: '#0b4f8c',
    width: '100%',
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#0b4f8c',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: '#0d9488',
    width: '100%',
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
    shadowColor: '#0d9488',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  secondaryButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  returnButton: {
    alignItems: 'center',
    paddingVertical: 4,
  },
  returnButtonText: {
    color: '#0b4f8c',
    fontSize: 14,
    fontWeight: '700',
  },
});