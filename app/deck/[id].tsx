// app/deck/[id].tsx
import React from 'react';
import { View, FlatList, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter, Link } from 'expo-router';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { useStore } from '@/store/useStore';
import { Play, Plus } from 'lucide-react-native';
import { Pencil } from 'lucide-react-native';

export default function DeckDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const deck = useStore((state) => state.decks.find((d) => d.id === id));
  const router = useRouter();

  if (!deck)
    return (
      <View className="flex-1 items-center justify-center">
        <Text>Колода не найдена</Text>
      </View>
    );

  return (
    <View className="flex-1 bg-background">
      {/* Header Info */}
      <View className="border-b border-border bg-card p-6">
        <Text className="text-3xl font-bold text-foreground">{deck.title}</Text>
        <Text className="mt-2 text-muted-foreground">{deck.description}</Text>
        <Text className="mt-1 text-sm font-medium text-primary">{deck.cards.length} карточки</Text>

        <View className="mt-6 flex-row gap-3">
          <Button
            className="flex-1 flex-row gap-2"
            onPress={() => router.push(`/study/${deck.id}`)}
            disabled={deck.cards.length === 0}>
            <Play size={16} color="currentColor" />
            <Text>Начать обучение</Text>
          </Button>
          <Link href={{ pathname: '/card/create', params: { deckId: deck.id } }} asChild>
            <Button variant="outline" className="flex-1 flex-row gap-2">
              <Plus size={16} color="white" />
              <Text>Добавить</Text>
            </Button>
          </Link>
        </View>
      </View>

      {/* Cards Preview */}
      <FlatList
        data={deck.cards}
        keyExtractor={(item) => item.id}
        contentContainerClassName="p-4 gap-3"
        ListHeaderComponent={
          <Text className="mb-2 ml-1 text-lg font-semibold text-foreground">Предпросмотр</Text>
        }
        renderItem={({ item }) => (
          <View className="flex-row items-center justify-between rounded-lg border border-border bg-muted/20 p-4">
            <View className="flex-1 pr-4">
              <Text className="font-semibold text-foreground" numberOfLines={1}>
                Q: {item.front}
              </Text>
              <Text className="mt-1 text-muted-foreground" numberOfLines={1}>
                A: {item.back}
              </Text>
            </View>

            {/* Кнопка редактирования */}
            <Link
              href={{
                pathname: '/card/edit',
                params: { deckId: deck.id, cardId: item.id },
              }}
              asChild>
              <TouchableOpacity className="rounded-full border border-border bg-background p-2">
                <Pencil size={18} className="text-backgroung" />
              </TouchableOpacity>
            </Link>
          </View>
        )}
      />
    </View>
  );
}
