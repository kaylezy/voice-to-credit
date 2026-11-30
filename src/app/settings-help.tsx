import React from 'react';
import BottomNav from './BottomNav';
import LegalScreen from '@/components/LegalScreen';
import { HELP } from '@/content/legal';

export default function SettingsHelpScreen() {
  return <LegalScreen doc={HELP} footer={<BottomNav />} />;
}