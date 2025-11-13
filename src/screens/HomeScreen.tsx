import { Alert, Pressable, ScrollView, Text, View } from 'react-native';

const assets = [
  { id: 'eth', name: 'Ethereum', amount: '2.569032 ETH', value: '$3,226.31', change: '+3.48%', positive: true, color: '#667EEA' },
  { id: 'dai', name: 'Dai', amount: '3,045.86 DAI', value: '$3,021.15', change: '-0.02%', positive: false, color: '#F4B731' },
  { id: 'avax', name: 'Avalanche', amount: '180.02 AVAX', value: '$2,440.09', change: '+1.54%', positive: true, color: '#F04D4D' },
  { id: 'cake', name: 'PancakeSwap', amount: '397.33 CAKE', value: '$1,573.63', change: '-0.02%', positive: false, color: '#FF9EC7' },
];

const pockets = [
  { id: 'house', label: 'Mi nueva casa', value: '$15,642.40', change: '+7.86%', icon: '🏡', text: 'text-emerald-500' },
  { id: 'tesla', label: 'Tesla Model S Plaid', value: '$28,389.21', change: '-2.13%', icon: '🚗', text: 'text-rose-500' },
];

const showDemoAlert = (action: string) => {
  Alert.alert('Funcionalidad simulada', action);
};

export const HomeScreen = () => {
  return (
    <ScrollView
      className="flex-1 bg-[#f4f5f9]"
      contentContainerClassName="px-6 pb-12"
      showsVerticalScrollIndicator={false}
    >
      <View className="flex-row items-center justify-between mt-6">
        <View className="flex-row items-center gap-3">
          <View className="w-12 h-12 rounded-2xl bg-black/5 items-center justify-center">
            <Text className="text-base font-semibold">OF</Text>
          </View>
          <View>
            <Text className="text-gray-400 text-xs uppercase tracking-[3px]">Mi billetera</Text>
            <Text className="text-gray-800 text-sm">0x8b...320f</Text>
          </View>
        </View>
        <View className="flex-row items-center gap-2">
          <View className="w-8 h-8 rounded-full bg-black/5" />
          <View className="w-10 h-10 rounded-2xl bg-white items-center justify-center shadow-md">
            <Text>⚙️</Text>
          </View>
        </View>
      </View>

      <View className="bg-white rounded-[32px] p-6 mt-6 shadow-lg shadow-black/5">
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-gray-400 text-xs uppercase tracking-[3px]">Balance general</Text>
            <Text className="text-4xl font-bold text-gray-900 mt-1">$54,292.79</Text>
          </View>
          <View className="px-3 py-1 bg-emerald-100 rounded-2xl">
            <Text className="text-emerald-500 font-semibold text-sm">+5.21%</Text>
          </View>
        </View>

        <View className="flex-row items-center gap-3 mt-6">
          <Pressable
            className="flex-1 bg-black rounded-3xl py-3 px-4 items-center justify-center"
            onPress={() => showDemoAlert('La opción \"Enviar\" es parte del demo')}
          >
            <Text className="text-white font-semibold">Enviar</Text>
          </Pressable>
          <Pressable
            className="flex-1 bg-black rounded-3xl py-3 px-4 items-center justify-center"
            onPress={() => showDemoAlert('La opción \"Recibir\" es parte del demo')}
          >
            <Text className="text-white font-semibold">Recibir</Text>
          </Pressable>
        </View>
      </View>

      <View className="mt-8">
        <Text className="text-gray-800 text-lg font-semibold">Activos</Text>
        <View className="mt-4 bg-white rounded-3xl p-4 shadow-md shadow-black/5">
          {assets.map((asset, index) => {
            const isLast = index === assets.length - 1;
            return (
              <View
                key={asset.id}
                className="flex-row items-center justify-between py-4 border-b border-gray-100"
                style={isLast ? { borderBottomWidth: 0 } : undefined}
              >
                <View className="flex-row items-center gap-3">
                  <View className="w-11 h-11 rounded-full items-center justify-center" style={{ backgroundColor: asset.color }}>
                    <Text className="text-white font-semibold">{asset.name[0]}</Text>
                  </View>
                  <View>
                    <Text className="text-gray-900 font-semibold">{asset.name}</Text>
                    <Text className="text-gray-400 text-sm">{asset.amount}</Text>
                  </View>
                </View>
                <View className="items-end">
                  <Text className="text-gray-900 font-semibold">{asset.value}</Text>
                  <Text className={asset.positive ? 'text-emerald-500 text-xs' : 'text-rose-500 text-xs'}>
                    {asset.change}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      </View>

      <View className="mt-8">
        <Text className="text-gray-800 text-lg font-semibold">Bolsillos</Text>
        <View className="flex-row flex-wrap gap-4 mt-4">
          {pockets.map((pocket) => (
            <View
              key={pocket.id}
              className="w-[46%] bg-white rounded-3xl p-4 shadow-md shadow-black/5"
              style={{ elevation: 2 }}
            >
              <View className="flex-row items-center justify-between">
                <Text className="text-gray-900 font-semibold">{pocket.value}</Text>
                <Text className="text-2xl">{pocket.icon}</Text>
              </View>
              <Text className="text-gray-400 text-xs mt-1">{pocket.label}</Text>
              <Text className={`${pocket.text} text-xs font-semibold mt-3`}>{pocket.change}</Text>
            </View>
          ))}
          <Pressable
            className="w-[46%] rounded-3xl border-dashed border-2 border-gray-200 p-4 items-center justify-center"
            onPress={() => showDemoAlert('Puedes agregar bolsillos cuando conectes una cuenta real')}
          >
            <Text className="text-2xl text-gray-300">+</Text>
            <Text className="text-gray-400 text-sm mt-1">Agregar bolsillo</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
};
