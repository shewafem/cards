// app/(tabs)/index.tsx
import React from 'react';
import { View, FlatList, TouchableOpacity } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react-native';
import { useStore } from '@/store/useStore';
import { Card as UICard } from '@/components/ui/card'; // Assuming you have a Card component wrapper

export default function HomeScreen() {
  const decks = useStore((state) => state.decks);
  const router = useRouter();

  return (
    <View className="flex-1 bg-background p-4">
      <FlatList
        data={decks}
        keyExtractor={(item) => item.id}
        contentContainerClassName="gap-4 pb-20"
        ListEmptyComponent={
          <View className="flex-1 justify-center items-center mt-20">
            <Text className="text-muted-foreground">Колоды не найдены. Создайте новую!</Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => router.push(`/deck/${item.id}`)}>
            <UICard className="p-4 bg-card border border-border rounded-xl">
              <Text className="text-xl font-bold text-foreground">{item.title}</Text>
              <Text className="text-sm text-muted-foreground mt-1">{item.description}</Text>
              <Text className="text-xs text-primary mt-4">{item.cards.length} карточек</Text>
            </UICard>
          </TouchableOpacity>
        )}
      />

      {/* Floating Action Button for New Deck */}
      <View className="absolute bottom-6 right-6">
        <Link href="/deck/create" asChild>
          <Button size="icon" className="h-14 w-14 rounded-full shadow-lg">
            <Plus color="black" size={24} />
          </Button>
        </Link>
      </View>
    </View>
  );
}