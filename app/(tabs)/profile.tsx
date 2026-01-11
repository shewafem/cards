// app/(tabs)/profile.tsx
import React from 'react';
import { View } from 'react-native';
import { Link } from 'expo-router';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { Heart, Activity } from 'lucide-react-native';
import { useStore } from '@/store/useStore';

export default function ProfileScreen() {
  const decks = useStore((state) => state.decks);
  
  // Calculate simple stats
  const totalDecks = decks.length;
  const totalCards = decks.reduce((acc, deck) => acc + deck.cards.length, 0);
  const totalFavorites = decks.reduce((acc, deck) => acc + deck.cards.filter(c => c.isFavorite).length, 0);

  return (
    <View className="flex-1 bg-background p-6 gap-6">
      <View className="flex-row items-center gap-4 mb-4">
        <View className="h-20 w-20 rounded-full bg-muted justify-center items-center">
            <Text className="text-2xl font-bold">Я</Text>
        </View>
        <View>
            <Text className="text-xl font-bold text-foreground">Студент</Text>
            <Text className="text-muted-foreground">Продолжай заниматься!</Text>
        </View>
      </View>

      <View className="bg-card p-6 rounded-xl border border-border gap-4">
        <Text className="text-lg font-semibold text-foreground">Статистика</Text>
        <View className="flex-row justify-between">
            <View className="items-center">
                <Text className="text-2xl font-bold text-primary">{totalDecks}</Text>
                <Text className="text-xs text-muted-foreground">Колоды</Text>
            </View>
            <View className="items-center">
                <Text className="text-2xl font-bold text-primary">{totalCards}</Text>
                <Text className="text-xs text-muted-foreground">Карточки</Text>
            </View>
            <View className="items-center">
                <Text className="text-2xl font-bold text-primary">{totalFavorites}</Text>
                <Text className="text-xs text-muted-foreground">Избранное</Text>
            </View>
        </View>
      </View>

      <Link href="/favorites" asChild>
        <Button variant="outline" className="flex-row justify-start gap-4 h-14">
            <Heart size={20} color="currentColor" />
            <Text>Мое избранное</Text>
        </Button>
      </Link>
    </View>
  );
}