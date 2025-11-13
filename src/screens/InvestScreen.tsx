import { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, Text, TextInput, View } from 'react-native';

const termOptions = [28, 91, 182, 364];
const annualRates: Record<number, number> = {
  28: 10.72,
  91: 11.12,
  182: 11.38,
  364: 11.85,
};

export const InvestScreen = () => {
  const [amount, setAmount] = useState('5000');
  const [selectedTerm, setSelectedTerm] = useState(91);
  const [autoRenew, setAutoRenew] = useState(true);

  const projected = useMemo(() => {
    const value = parseFloat(amount) || 0;
    const annualRate = annualRates[selectedTerm];
    const earnings = (value * (annualRate / 100) * (selectedTerm / 360)).toFixed(2);
    return Number.isNaN(Number(earnings)) ? '0.00' : earnings;
  }, [amount, selectedTerm]);

  return (
    <ScrollView
      className="flex-1 bg-[#f4f5f9]"
      contentContainerClassName="px-6 pb-16"
      showsVerticalScrollIndicator={false}
    >
      <View className="mt-8 mb-6">
        <Text className="text-gray-400 text-xs uppercase tracking-[3px]">Simulador</Text>
        <Text className="text-gray-900 text-3xl font-semibold mt-2">Construye tu orden</Text>
        <Text className="text-gray-500 mt-1">Ajusta monto y plazo para estimar el rendimiento de Cetes.</Text>
      </View>

      <View className="bg-white rounded-3xl p-5 shadow-lg shadow-black/5">
        <Text className="text-gray-400 text-xs uppercase tracking-[3px]">Monto a invertir</Text>
        <TextInput
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
          placeholder="$10,000"
          className="text-4xl font-semibold text-gray-900 mt-2"
        />
        <Text className="text-gray-400 text-xs mt-1">MXN · sin mínimo · liquidez al vencimiento</Text>
      </View>

      <View className="mt-6">
        <Text className="text-gray-800 text-lg font-semibold mb-3">Plazo sugerido</Text>
        <View className="flex-row flex-wrap gap-3">
          {termOptions.map((term) => {
            const active = term === selectedTerm;
            return (
              <Pressable
                key={term}
                className={`px-5 py-4 rounded-2xl border ${
                  active ? 'bg-black border-black' : 'bg-white border-gray-200'
                }`}
                onPress={() => setSelectedTerm(term)}
              >
                <Text className={active ? 'text-white font-semibold' : 'text-gray-900 font-semibold'}>
                  {term} días
                </Text>
                <Text className={active ? 'text-white/70 text-xs' : 'text-gray-400 text-xs'}>
                  {annualRates[term]}% estimado
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View className="mt-6 bg-white rounded-3xl p-5 shadow-lg shadow-black/5">
        <Text className="text-gray-400 text-xs uppercase tracking-[3px]">Proyección al vencimiento</Text>
        <Text className="text-4xl text-gray-900 font-semibold mt-2">${projected}</Text>
        <Text className="text-gray-400 text-xs mt-2">
          Calculada con interés simple · retención estimada 0.97% · referencia informativa
        </Text>
        <View className="flex-row justify-between mt-4">
          <View>
            <Text className="text-gray-400 text-xs uppercase">Tasa anual</Text>
            <Text className="text-gray-900 font-semibold text-lg">{annualRates[selectedTerm]}%</Text>
          </View>
          <View>
            <Text className="text-gray-400 text-xs uppercase">Rendimiento</Text>
            <Text className="text-emerald-500 font-semibold text-lg">+${projected}</Text>
          </View>
        </View>
      </View>

      <View className="mt-6 bg-white rounded-3xl p-5 shadow-lg shadow-black/5">
        <View className="flex-row justify-between items-center">
          <View>
            <Text className="text-gray-900 font-semibold">Reinversión automática</Text>
            <Text className="text-gray-400 text-xs mt-1">Mantén tu capital en la siguiente subasta</Text>
          </View>
          <Pressable
            accessibilityRole="switch"
            accessibilityState={{ checked: autoRenew }}
            onPress={() => setAutoRenew((prev) => !prev)}
            className={`w-14 h-7 rounded-full ${autoRenew ? 'bg-emerald-400' : 'bg-gray-300'}`}
          >
            <View className={`w-6 h-6 bg-white rounded-full mt-0.5 ${autoRenew ? 'ml-7' : 'ml-1'}`} />
          </Pressable>
        </View>
        <Pressable
          className="bg-black rounded-2xl mt-6 py-4"
          onPress={() =>
            Alert.alert(
              'Orden simulada',
              `Prepararemos tu orden por $${amount || '0'} a ${selectedTerm} días con renovación ${
                autoRenew ? 'activa' : 'apagada'
              }.`,
            )
          }
        >
          <Text className="text-center text-white font-semibold text-base">Programar orden simulada</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
};
