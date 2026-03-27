import React from 'react';
import { TheoryModule } from './TheoryAnimations';

interface TeoriProps {
  onNavigate: (module: string) => void;
  onShowToast: (msg: string) => void;
}

export default function Teori({ onNavigate, onShowToast }: TeoriProps) {
  return <TheoryModule onComplete={() => onNavigate('lab')} onBack={() => onNavigate('dashboard')} />;
}
