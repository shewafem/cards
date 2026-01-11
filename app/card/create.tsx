// app/card/create.tsx
import React, { useState } from 'react';
import { View, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useStore } from '@/store/useStore';

export default function CreateCardScreen() {
  // 1. Robust parameter handling
  const params = useLocalSearchParams();
  const deckId = typeof params.deckId === 'string' ? params.deckId : params.deckId?.[0];
  
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const addCardToDeck = useStore((state) => state.addCardToDeck);
  const router = useRouter();

  const handleSave = () => {
    if (!deckId) {
      Alert.alert('Error', 'Deck ID is missing. Cannot save card.');
      return;
    }
    if (!front.trim() || !back.trim()) {
      Alert.alert('Validation', 'Please fill in both fields.');
      return;
    }

    addCardToDeck(deckId, front, back);
    router.back();
  };

  return (
    <View className="flex-1 bg-background p-6 gap-6">
      <View>
        <Text className="text-xl font-bold mb-4">Добавить новую карточку</Text>
      </View>
      
      <View className="gap-2">
        <Text className="font-medium text-foreground">Вопрос</Text>
        <Input 
          value={front} 
          onChangeText={setFront} 
          placeholder="e.g. Что такое компонент?" 
          autoFocus
        />
      </View>
      
      <View className="gap-2">
        <Text className="font-medium text-foreground">Ответ</Text>
        <Input 
          value={back} 
          onChangeText={setBack} 
          placeholder="e.g. A reusable building block." 
        />
      </View>
      
      <Button onPress={handleSave} className="mt-4">
        <Text>Сохранить</Text>
      </Button>
    </View>
  );
}