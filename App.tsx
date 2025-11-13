import { useEffect, useMemo, useState } from 'react';
import { SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import './global.css';
import { BottomNav, TabRoute } from './src/components/BottomNav';
import { HomeScreen } from './src/screens/HomeScreen';
import { InvestScreen } from './src/screens/InvestScreen';
import { LoadingScreen } from './src/screens/LoadingScreen';
import { PortfolioScreen } from './src/screens/PortfolioScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabRoute>('home');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  const CurrentScreen = useMemo(() => {
    switch (activeTab) {
      case 'invest':
        return InvestScreen;
      case 'portfolio':
        return PortfolioScreen;
      case 'settings':
        return SettingsScreen;
      default:
        return HomeScreen;
    }
  }, [activeTab]);

  if (isLoading) {
    return (
      <>
        <LoadingScreen />
        <StatusBar style="light" />
      </>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#f4f5f9]">
      <StatusBar style="light" />
      <CurrentScreen />
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </SafeAreaView>
  );
}
