import React from 'react';
import BottomNav from './BottomNav';
import LegalScreen from '@/components/LegalScreen';
import { PRIVACY_POLICY } from '@/content/legal';

export default function SettingsPrivacyScreen() {
  return <LegalScreen doc={PRIVACY_POLICY} footer={<BottomNav />} />;
}