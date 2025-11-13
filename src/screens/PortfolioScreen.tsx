import { ScrollView, Text, View } from 'react-native';

const positions = [
  {
    id: 'cete-28',
    name: 'CETE 28 días',
    invested: 60000,
    rate: 10.7,
    maturity: '5 FEB 2025',
    progress: 0.72,
  },
  {
    id: 'cete-91',
    name: 'CETE 91 días',
    invested: 80000,
    rate: 11.1,
    maturity: '10 ABR 2025',
    progress: 0.38,
  },
  {
    id: 'bonde-182',
    name: 'Bonde D 182',
    invested: 45000,
    rate: 11.6,
    maturity: '28 MAY 2025',
    progress: 0.2,
  },
];

const metrics = [
  { label: 'Valor invertido', value: '$185,000 MXN' },
  { label: 'Duración promedio', value: '83 días' },
  { label: 'Liquidez próxima', value: '$32,500 MXN' },
];

export const PortfolioScreen = () => {
  return (
    <ScrollView
      className="flex-1 bg-[#f4f5f9]"
      contentContainerClassName="px-6 pb-16"
      showsVerticalScrollIndicator={false}
    >
      <View className="mt-8 mb-6">
        <Text className="text-gray-400 text-xs uppercase tracking-[3px]">Portafolio</Text>
        <Text className="text-gray-900 text-3xl font-semibold mt-2">Visión detallada</Text>
        <Text className="text-gray-500 mt-1">Revisa cada posición simulada y su avance hacia el vencimiento.</Text>
      </View>

      <View className="flex-row flex-wrap gap-4">
        {metrics.map((metric) => (
          <View
            key={metric.label}
            className="flex-1 min-w-[45%] bg-white rounded-3xl p-4 shadow-md shadow-black/5"
          >
            <Text className="text-gray-400 text-xs uppercase">{metric.label}</Text>
            <Text className="text-gray-900 font-semibold text-lg mt-2">{metric.value}</Text>
          </View>
        ))}
      </View>

      <View className="mt-8 gap-4">
        {positions.map((position) => (
          <View key={position.id} className="bg-white rounded-3xl p-5 shadow-lg shadow-black/5">
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="text-gray-900 text-lg font-semibold">{position.name}</Text>
                <Text className="text-gray-400 text-xs">Vence {position.maturity}</Text>
              </View>
              <Text className="text-emerald-500 text-sm font-semibold">{position.rate}%</Text>
            </View>

            <View className="mt-4">
              <Text className="text-gray-400 text-xs uppercase">Capital colocado</Text>
              <Text className="text-gray-900 text-xl font-semibold">
                ${position.invested.toLocaleString('es-MX')} MXN
              </Text>
            </View>

            <View className="mt-4">
              <View className="h-2 bg-gray-100 rounded-full">
                <View
                  className="h-full bg-gray-900 rounded-full"
                  style={{ width: `${Math.min(position.progress * 100, 100)}%` }}
                />
              </View>
              <Text className="text-gray-400 text-xs mt-2">
                {Math.round(position.progress * 100)}% del plazo transcurrido
              </Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};
