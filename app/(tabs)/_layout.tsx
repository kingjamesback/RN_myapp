import { Slot } from 'expo-router';
import React from 'react';

// 이 레이아웃은 이제 탭 바 없이 자식 화면을 바로 보여주는 역할만 합니다.
export default function TabLayout(): React.ReactNode {
  return <Slot />;
}