// app/favorites.tsx
import React from 'react';
import { View, FlatList, TouchableOpacity } from 'react-native';
import { Text } from '@/components/ui/text';
import { useStore } from '@/store/useStore';
import { Heart } from 'lucide-react-native';

export default function FavoritesScreen() {
  const decks = useStore((state) => state.decks);
  const toggleFavorite = useStore((state) => state.toggleFavorite);

  // Flatten all favorite cards into one list
  const favorites = decks.flatMap((deck) => 
    deck.cards
      .filter((card) => card.isFavorite)
      .map((card) => ({ ...card, deckTitle: deck.title, deckId: deck.id }))
  );

  return (
    <View className="flex-1 bg-background">
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        contentContainerClassName="p-4 gap-4"
        ListEmptyComponent={
            <View className="flex-1 items-center justify-center mt-20">
                <Text className="text-muted-foreground">No favorite cards yet.</Text>
            </View>
        }
        renderItem={({ item }) => (
          <View className="p-4 bg-card border border-border rounded-xl flex-row justify-between items-center">
            <View className="flex-1 mr-4">
                <Text className="text-xs text-muted-foreground mb-1">{item.deckTitle}</Text>
                <Text className="font-semibold text-foreground text-lg">{item.front}</Text>
                <Text className="text-muted-foreground mt-1">{item.back}</Text>
            </View>
            <TouchableOpacity onPress={() => toggleFavorite(item.deckId, item.id)}>
                <Heart size={24} fill="red" color="red" />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}