import React, { useState, useEffect } from 'react';
import { View, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard, TextInput } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { useStore } from '@/store/useStore';
import { X, Save, ArrowLeft } from 'lucide-react-native';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { clsx } from 'clsx'; // Make sure you have this or use your lib/utils 'cn'

export default function EditCardScreen() {
  const params = useLocalSearchParams();
  const deckId = typeof params.deckId === 'string' ? params.deckId : '';
  const cardId = typeof params.cardId === 'string' ? params.cardId : '';
  
  const router = useRouter();
  const editCard = useStore((state) => state.editCard);
  const deck = useStore((state) => state.decks.find((d) => d.id === deckId));
  const card = deck?.cards.find((c) => c.id === cardId);

  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [focusedField, setFocusedField] = useState<'front' | 'back' | null>(null);

  // Load data
  useEffect(() => {
    if (card) {
      setFront(card.front);
      setBack(card.back);
    }
  }, [card]);

  const handleSave = () => {
    if (!front.trim() || !back.trim()) return;
    editCard(deckId, cardId, front, back);
    router.back();
  };

  if (!card) return null;

  return (
    <View className="flex-1 bg-background relative overflow-hidden">
      {/* Ambient Background Glow */}
      <View className="absolute top-[-10%] right-[-30%] w-[300px] h-[300px] bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
      <View className="absolute bottom-[-10%] left-[-20%] w-[250px] h-[250px] bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View className="flex-1 p-6">
            
            {/* Header */}
            <Animated.View entering={FadeInDown.delay(100).springify()} className="flex-row justify-between items-center mb-8">
              <View>
                <Text className="text-2xl font-bold text-foreground">Редактирование</Text>
                <Text className="text-muted-foreground text-sm">Обновить</Text>
              </View>
              <Button variant="ghost" size="icon" className="rounded-full bg-muted/20" onPress={() => router.back()}>
                <X size={20} className="text-muted-foreground" />
              </Button>
            </Animated.View>

            {/* Form Fields */}
            <View className="gap-6 flex-1">
              
              {/* Question Input */}
              <Animated.View entering={FadeInDown.delay(200).springify()}>
                <Text className="text-xs uppercase font-bold text-primary mb-2 tracking-wider ml-1">
                  Вопрос
                </Text>
                <View 
                  className={clsx(
                    "bg-card border rounded-2xl overflow-hidden transition-all duration-200",
                    focusedField === 'front' ? "border-primary bg-primary/5 shadow-sm shadow-primary/20" : "border-border"
                  )}
                >
                  <TextInput
                    value={front}
                    onChangeText={setFront}
                    onFocus={() => setFocusedField('front')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Enter question..."
                    placeholderTextColor="#666"
                    multiline
                    style={{ paddingTop: 16, paddingBottom: 16, paddingHorizontal: 16, minHeight: 120, fontSize: 18, color: 'white', textAlignVertical: 'top' }}
                  />
                </View>
              </Animated.View>

              {/* Answer Input */}
              <Animated.View entering={FadeInDown.delay(300).springify()}>
                <Text className="text-xs uppercase font-bold text-green-500 mb-2 tracking-wider ml-1">
                  Ответ
                </Text>
                <View 
                  className={clsx(
                    "bg-card border rounded-2xl overflow-hidden transition-all duration-200",
                    focusedField === 'back' ? "border-green-500 bg-green-500/5 shadow-sm shadow-green-500/20" : "border-border"
                  )}
                >
                  <TextInput
                    value={back}
                    onChangeText={setBack}
                    onFocus={() => setFocusedField('back')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Enter answer..."
                    placeholderTextColor="#666"
                    multiline
                    style={{ paddingTop: 16, paddingBottom: 16, paddingHorizontal: 16, minHeight: 120, fontSize: 18, color: 'white', textAlignVertical: 'top' }}
                  />
                </View>
              </Animated.View>

            </View>

            {/* Footer Actions */}
            <Animated.View 
              entering={FadeIn.delay(400)} 
              className="pt-6 border-t border-border/50 flex-row gap-4 mb-2"
            >
              <Button 
                variant="outline" 
                onPress={() => router.back()}
                className="flex-1 h-14 rounded-xl border-border/50 bg-transparent active:bg-muted/20"
              >
                <ArrowLeft size={20} className="text-muted-foreground mr-2" />
                <Text className="text-muted-foreground font-medium">Отмена</Text>
              </Button>
              
              <Button 
                onPress={handleSave}
                disabled={!front.trim() || !back.trim()}
                className={clsx(
                  "flex-1 h-14 rounded-xl flex-row gap-2 shadow-lg",
                  (!front.trim() || !back.trim()) ? "opacity-50" : "bg-primary shadow-primary/25"
                )}
              >
                <Save size={20} className="text-primary-foreground" />
                <Text className="font-bold text-lg text-primary-foreground">Сохранить</Text>
              </Button>
            </Animated.View>

          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </View>
  );
}