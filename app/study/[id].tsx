import React, { useState, useEffect } from 'react';
import { View, TouchableOpacity, StyleSheet, Alert, Dimensions } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Text } from '@/components/ui/text';
import { useStore, Card } from '@/store/useStore';
import { CheckCircle2, MoreVertical, X, LogOut } from 'lucide-react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolate,
  withTiming,
  runOnJS,
  SharedValue,
} from 'react-native-reanimated';
import { clsx } from 'clsx';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Types for readability
enum StudyRating {
  AGAIN,
  HARD,
  GOOD,
  EASY,
}

export default function StudyScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  // State
  const deck = useStore((state) => state.decks.find((d) => d.id === id));
  const [cards, setCards] = useState<Card[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  // Animation Values
  const rotate = useSharedValue(0);

  // Initialize Cards (Shuffle)
  useEffect(() => {
    if (deck?.cards) {
      // Create a shallow copy and shuffle
      const shuffled = [...deck.cards].sort(() => Math.random() - 0.5);
      setCards(shuffled);
    }
  }, [deck]);

  // Handlers
  const handleFlip = () => {
    rotate.value = withSpring(isFlipped ? 0 : 1, { damping: 20, stiffness: 90 });
    setIsFlipped(!isFlipped);
  };

  const handleRate = (rating: StudyRating) => {
    // Reset Flip Animation
    rotate.value = withTiming(0, { duration: 200 }, () => {
      runOnJS(setIsFlipped)(false);

      if (currentIndex < cards.length - 1) {
        runOnJS(setCurrentIndex)(currentIndex + 1);
      } else {
        runOnJS(setCompleted)(true);
      }
    });
  };

  const handleEndSession = () => {
    Alert.alert('End Session?', 'Do you want to end the session? Current progress will be lost.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'End', style: 'destructive', onPress: () => setCompleted(true) },
    ]);
  };

  // --- Render: Empty State ---
  if (!cards.length) {
    return (
      <View className="flex-1 items-center justify-center bg-background p-8">
        <Text className="mb-4 text-muted-foreground">No cards in this deck.</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text className="font-bold text-primary">Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // --- Render: Completed State ---
  if (completed) {
    return (
      <View className="flex-1 items-center justify-center bg-background p-6">
        <View className="mb-6 h-20 w-20 items-center justify-center rounded-full bg-green-500/20">
          <CheckCircle2 size={40} color="#22c55e" />
        </View>
        <Text className="mb-2 text-3xl font-bold text-foreground">Session Finished!</Text>
        <Text className="mb-8 text-center text-muted-foreground">
          You reviewed {currentIndex + (currentIndex < cards.length - 1 ? 0 : 1)} out of{' '}
          {cards.length} cards.
        </Text>
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-full items-center rounded-xl border border-border bg-card p-4 active:opacity-80">
          <Text className="text-lg font-bold text-foreground">Back to Deck</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const currentCard = cards[currentIndex];
  const progress = (currentIndex / cards.length) * 100;

  // --- Main Render ---
  return (
    <View
      className="relative flex-1 bg-background"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>

      {/* Header */}
      <View className="z-50 flex-row items-center justify-between px-6 pt-2">
        <TouchableOpacity
          onPress={handleEndSession}
          className="-ml-2 rounded-full p-2 active:bg-muted/20">
          <X size={24} className="text-muted-foreground" />
        </TouchableOpacity>

        <Text className="font-mono text-sm text-muted-foreground">
          {currentIndex + 1} / {cards.length}
        </Text>

        <View className="relative z-50">
          <TouchableOpacity
            onPress={() => setShowMenu(!showMenu)}
            className={clsx('-mr-2 rounded-full p-2', showMenu ? 'bg-muted/20' : '')}>
            <MoreVertical
              size={24}
              className={showMenu ? 'text-foreground' : 'text-muted-foreground'}
            />
          </TouchableOpacity>

          {/* Custom Dropdown Menu */}
          {showMenu && (
            <View className="absolute right-0 top-10 z-50 w-48 overflow-hidden rounded-xl border border-border bg-card shadow-lg">
              <View className="border-b border-border p-2">
                <Text className="px-2 pb-1 text-xs text-muted-foreground">Learning Menu</Text>
              </View>
              <TouchableOpacity
                onPress={() => {
                  setShowMenu(false);
                  handleEndSession();
                }}
                className="flex-row items-center gap-2 px-4 py-3 active:bg-destructive/10">
                <LogOut size={16} className="text-destructive" />
                <Text className="font-medium text-destructive">End Session</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>

      {/* Touch overlay to close menu if open */}
      {showMenu && (
        <TouchableOpacity
          className="absolute inset-0 z-40"
          activeOpacity={1}
          onPress={() => setShowMenu(false)}
        />
      )}

      {/* Progress Bar */}
      <View className="z-30 mt-4 h-1 w-full bg-muted/20">
        <View className="h-full bg-primary" style={{ width: `${progress}%` }} />
      </View>

      {/* Card Area */}
      <View className="z-10 flex-1 items-center justify-center px-6">
        <Flashcard
          front={currentCard.front}
          back={currentCard.back}
          rotate={rotate}
          onPress={handleFlip}
        />
      </View>

      {/* Controls Area */}
      <View className="z-30 h-32 justify-center px-4 pb-4">
        {!isFlipped ? (
          <View className="items-center">
            <Text className="text-sm text-muted-foreground opacity-60">Tap card to flip</Text>
          </View>
        ) : (
          <View className="flex-row gap-2">
            <RatingButton
              label="Again"
              subLabel="<1m"
              colorClass="red"
              onPress={() => handleRate(StudyRating.AGAIN)}
            />
            <RatingButton
              label="Hard"
              subLabel="2d"
              colorClass="orange"
              onPress={() => handleRate(StudyRating.HARD)}
            />
            <RatingButton
              label="Good"
              subLabel="4d"
              colorClass="blue"
              onPress={() => handleRate(StudyRating.GOOD)}
            />
            <RatingButton
              label="Easy"
              subLabel="7d"
              colorClass="green"
              onPress={() => handleRate(StudyRating.EASY)}
            />
          </View>
        )}
      </View>
    </View>
  );
}

// --- Sub-components ---

// 1. Flashcard Component (With Reanimated logic)
const Flashcard = ({
  front,
  back,
  rotate,
  onPress,
}: {
  front: string;
  back: string;
  rotate: SharedValue<number>;
  onPress: () => void;
}) => {
  const frontAnimatedStyle = useAnimatedStyle(() => {
    const rotateValue = interpolate(rotate.value, [0, 1], [0, 180]);
    return {
      transform: [{ rotateY: `${rotateValue}deg` }],
      zIndex: rotate.value < 0.5 ? 1 : 0,
      backfaceVisibility: 'hidden',
    };
  });

  const backAnimatedStyle = useAnimatedStyle(() => {
    const rotateValue = interpolate(rotate.value, [0, 1], [180, 360]);
    return {
      transform: [{ rotateY: `${rotateValue}deg` }],
      zIndex: rotate.value > 0.5 ? 1 : 0,
      backfaceVisibility: 'hidden',
    };
  });

  return (
    <TouchableOpacity activeOpacity={1} onPress={onPress} style={styles.perspectiveContainer}>
      {/* Front */}
      <Animated.View
        className="absolute h-80 w-full items-center justify-center rounded-2xl border border-border bg-card p-6 shadow-sm"
        style={[styles.backfaceHidden, frontAnimatedStyle]}>
        <Text className="text-center text-2xl font-bold text-foreground">{front}</Text>
      </Animated.View>

      {/* Back */}
      <Animated.View
        className="absolute h-80 w-full items-center justify-center rounded-2xl border border-border bg-muted/30 p-6 shadow-sm"
        style={[styles.backfaceHidden, backAnimatedStyle]}>
        <Text className="text-center text-2xl font-bold text-primary">{back}</Text>
      </Animated.View>
    </TouchableOpacity>
  );
};

// 2. Rating Button Component
const RatingButton = ({
  label,
  subLabel,
  colorClass,
  onPress,
}: {
  label: string;
  subLabel: string;
  colorClass: string;
  onPress: () => void;
}) => {
  // Mapping simplified colors to Tailwind/Nativewind classes
  // Note: Safelist these classes or ensure they exist in your Tailwind config if using JIT strictly,
  // but standard colors (red-500, etc) usually work out of box in NativeWind.

  const styles = {
    red: 'bg-red-500/10 border-red-500/30',
    orange: 'bg-orange-500/10 border-orange-500/30',
    blue: 'bg-blue-500/10 border-blue-500/30',
    green: 'bg-green-500/10 border-green-500/30',

    text: {
      red: 'text-red-500',
      orange: 'text-orange-500',
      blue: 'text-blue-500',
      green: 'text-green-500',
    },
  };

  const bgStyle = styles[colorClass as keyof typeof styles];
  const textStyle = styles.text[colorClass as keyof typeof styles.text];

  return (
    <TouchableOpacity
      onPress={onPress}
      className={clsx(
        'flex-1 items-center justify-center rounded-xl border py-3 active:scale-95',
        bgStyle
      )}>
      <Text className={clsx('text-sm font-bold', textStyle)}>{label}</Text>
      <Text className={clsx('mt-1 text-xs opacity-60', textStyle)}>{subLabel}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  perspectiveContainer: {
    width: "100%",
    maxWidth: 340,
    height: 320,
    perspective: 1000 as any,
  },
  backfaceHidden: {
    backfaceVisibility: 'hidden',
  },
});
