import React from 'react';
import BottomNav from './BottomNav';
import LegalScreen from '@/components/LegalScreen';
import { TERMS } from '@/content/legal';

export default function SettingsTermsScreen() {
  return <LegalScreen doc={TERMS} footer={<BottomNav />} />;
}