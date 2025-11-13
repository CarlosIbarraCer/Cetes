import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

export type TabRoute = 'home' | 'invest' | 'portfolio' | 'settings';

const tabs: Array<{ key: TabRoute; label: string; icon: keyof typeof Ionicons.glyphMap }> = [
  { key: 'home', label: 'Inicio', icon: 'home-outline' },
  { key: 'invest', label: 'Invertir', icon: 'stats-chart-outline' },
  { key: 'portfolio', label: 'Portafolio', icon: 'pie-chart-outline' },
  { key: 'settings', label: 'Cuenta', icon: 'settings-outline' },
];

type BottomNavProps = {
  activeTab: TabRoute;
  onTabChange: (tab: TabRoute) => void;
};

export const BottomNav = ({ activeTab, onTabChange }: BottomNavProps) => {
  return (
    <View className="flex-row bg-white border-t border-gray-200 py-3 px-2 rounded-t-[28px] shadow-2xl shadow-black/10">
      {tabs.map((tab) => {
        const active = tab.key === activeTab;
        return (
          <Pressable
            key={tab.key}
            className="flex-1 items-center justify-center"
            onPress={() => onTabChange(tab.key)}
          >
            <Ionicons name={tab.icon} size={22} color={active ? '#111827' : '#94a3b8'} />
            <Text className={`text-xs mt-1 ${active ? 'text-gray-900 font-semibold' : 'text-gray-400'}`}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};
