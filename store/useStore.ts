// store/useStore.ts
import { create } from 'zustand';

export interface Card {
  id: string;
  front: string;
  back: string;
  isFavorite: boolean;
}

export interface Deck {
  id: string;
  title: string;
  description: string;
  cards: Card[];
}

interface AppState {
  decks: Deck[];
  addDeck: (title: string, description: string) => void;
  addCardToDeck: (deckId: string, front: string, back: string) => void;
  toggleFavorite: (deckId: string, cardId: string) => void;
  deleteDeck: (deckId: string) => void;
  editCard: (deckId: string, cardId: string, front: string, back: string) => void;
}

export const useStore = create<AppState>((set) => ({
  decks: [
    {
      id: '1',
      title: 'Основы JavaScript',
      description: 'Основные концепции JS',
      cards: [
        {
          id: 'c1',
          front: 'Что такое замыкание?',
          back: 'Функция, объединенная со своей лексической средой.',
          isFavorite: false,
        },
        {
          id: 'c2',
          front: 'Что такое хойстинг?',
          back: 'Перемещение объявлений в начало.',
          isFavorite: true,
        },
      ],
    },
  ],
  addDeck: (title, description) =>
    set((state) => ({
      decks: [...state.decks, { id: Math.random().toString(), title, description, cards: [] }],
    })),
  addCardToDeck: (deckId, front, back) =>
    set((state) => ({
      decks: state.decks.map((deck) =>
        deck.id === deckId
          ? {
              ...deck,
              cards: [
                ...deck.cards,
                { id: Math.random().toString(), front, back, isFavorite: false },
              ],
            }
          : deck
      ),
    })),
  toggleFavorite: (deckId, cardId) =>
    set((state) => ({
      decks: state.decks.map((deck) =>
        deck.id === deckId
          ? {
              ...deck,
              cards: deck.cards.map((card) =>
                card.id === cardId ? { ...card, isFavorite: !card.isFavorite } : card
              ),
            }
          : deck
      ),
    })),
  deleteDeck: (deckId) => set((state) => ({ decks: state.decks.filter((d) => d.id !== deckId) })),
  editCard: (deckId, cardId, front, back) =>
    set((state) => ({
      decks: state.decks.map((deck) =>
        deck.id === deckId
          ? {
              ...deck,
              cards: deck.cards.map((card) =>
                card.id === cardId ? { ...card, front, back } : card
              ),
            }
          : deck
      ),
    })),
}));
