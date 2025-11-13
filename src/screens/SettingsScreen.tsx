import { useState } from 'react';
import { Alert, Pressable, ScrollView, Switch, Text, View } from 'react-native';

const quickLinks = [
  { label: 'Actualizar contraseña', hint: 'Último cambio hace 45 días' },
  { label: 'Ver documentos KYC', hint: 'Carta Open Finance y expediente' },
  { label: 'Centro de ayuda', hint: 'Preguntas frecuentes y soporte' },
];

export const SettingsScreen = () => {
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [biometricsEnabled, setBiometricsEnabled] = useState(false);

  return (
    <ScrollView
      className="flex-1 bg-[#f4f5f9]"
      contentContainerClassName="px-6 pb-16"
      showsVerticalScrollIndicator={false}
    >
      <View className="mt-8 mb-6">
        <Text className="text-gray-400 text-xs uppercase tracking-[3px]">Cuenta</Text>
        <Text className="text-gray-900 text-3xl font-semibold mt-2">Preferencias</Text>
        <Text className="text-gray-500 mt-1">Controla notificaciones, seguridad y accesos Open Finances.</Text>
      </View>

      <View className="bg-white rounded-3xl p-5 shadow-lg shadow-black/5">
        <Text className="text-gray-900 font-semibold text-lg">Alertas inteligentes</Text>
        <Text className="text-gray-400 text-sm mt-1">Recibe cambios de tasa objetivo y recordatorios de vencimiento.</Text>
        <View className="flex-row justify-between items-center mt-4">
          <Text className="text-gray-600">Activar alertas</Text>
          <Switch
            value={alertsEnabled}
            onValueChange={setAlertsEnabled}
            trackColor={{ true: '#34d399', false: '#d1d5db' }}
            thumbColor="white"
          />
        </View>
      </View>

      <View className="bg-white rounded-3xl p-5 shadow-lg shadow-black/5 mt-6">
        <Text className="text-gray-900 font-semibold text-lg">Seguridad</Text>
        <View className="flex-row justify-between items-center mt-4">
          <View>
            <Text className="text-gray-900">Biometría</Text>
            <Text className="text-gray-400 text-xs">Protege el acceso a tu portafolio</Text>
          </View>
          <Switch
            value={biometricsEnabled}
            onValueChange={setBiometricsEnabled}
            trackColor={{ true: '#34d399', false: '#d1d5db' }}
            thumbColor="white"
          />
        </View>
        <Pressable className="mt-4" onPress={() => Alert.alert('Gestión de dispositivos', 'Opción disponible en la versión conectada.')}>
          <Text className="text-emerald-500 font-semibold">Gestionar dispositivos</Text>
        </Pressable>
      </View>

      <View className="bg-white rounded-3xl p-5 shadow-lg shadow-black/5 mt-6">
        <Text className="text-gray-900 font-semibold text-lg">Accesos rápidos</Text>
        <View className="mt-4">
          {quickLinks.map((link, index) => (
            <Pressable
              key={link.label}
              className="py-4 border-b border-gray-100"
              style={index === quickLinks.length - 1 ? { borderBottomWidth: 0 } : undefined}
              onPress={() => Alert.alert(link.label, 'Disponible en la integración con Open Finances.')}
            >
              <Text className="text-gray-900 font-semibold">{link.label}</Text>
              <Text className="text-gray-400 text-xs mt-1">{link.hint}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};
