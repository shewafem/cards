// app/deck/create.tsx
import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input'; // Assuming standard RNR Input
import { useStore } from '@/store/useStore';

export default function CreateDeckScreen() {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const addDeck = useStore((state) => state.addDeck);
  const router = useRouter();

  const handleCreate = () => {
    if (!title) return;
    addDeck(title, desc);
    router.back();
  };

  return (
    <View className="flex-1 bg-background p-6 gap-6">
      <View className="gap-2">
        <Text className="font-medium text-foreground">Deck Title</Text>
        <Input placeholder="e.g. Spanish Basics" value={title} onChangeText={setTitle} />
      </View>
      <View className="gap-2">
        <Text className="font-medium text-foreground">Description</Text>
        <Input placeholder="Short description..." value={desc} onChangeText={setDesc} />
      </View>
      <Button onPress={handleCreate}>
        <Text>Create Deck</Text>
      </Button>
    </View>
  );
}