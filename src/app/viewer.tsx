import { useRef, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, PanResponder, Animated, Pressable, TextInput, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { X, Grid3x3, MoreHorizontal, Smile } from 'lucide-react-native';
import { colors, spacing, typography, borderRadius } from '../constants/theme';
import { useMoments } from '../stores/MomentsContext';
import { useViewer } from '../stores/ViewerContext';
import * as Haptics from 'expo-haptics';

const { height } = Dimensions.get('window');
const SWIPE_THRESHOLD = 50;

const quickReactions = ['❤️', '🔥', '😍', '🥰'];

export default function ViewerScreen() {
  const { moments } = useMoments();
  const { currentIndex, setCurrentIndex, closeViewer } = useViewer();
  const [replyText, setReplyText] = useState('');
  
  const translateY = useRef(new Animated.Value(0)).current;
  const currentMoment = moments[currentIndex];

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return Math.abs(gestureState.dy) > 10;
      },
      onPanResponderMove: (_, gestureState) => {
        translateY.setValue(gestureState.dy);
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dy > SWIPE_THRESHOLD && currentIndex > 0) {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          goToPrevious();
        } else if (gestureState.dy < -SWIPE_THRESHOLD && currentIndex < moments.length - 1) {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          goToNext();
        } else {
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: true,
            damping: 20,
            stiffness: 200,
          }).start();
        }
      },
    })
  ).current;

  const goToNext = () => {
    Animated.timing(translateY, {
      toValue: -height,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setCurrentIndex(currentIndex + 1);
      translateY.setValue(0);
    });
  };

  const goToPrevious = () => {
    Animated.timing(translateY, {
      toValue: height,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setCurrentIndex(currentIndex - 1);
      translateY.setValue(0);
    });
  };

  const handleReactionPress = (emoji: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    console.log('React with:', emoji);
  };

  const handleSendReply = () => {
    if (replyText.trim()) {
      console.log('Send reply:', replyText);
      setReplyText('');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  if (!currentMoment) {
    return null;
  }

  const timeAgo = '1d';

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.momentContainer,
          {
            transform: [{ translateY }],
          },
        ]}
        {...panResponder.panHandlers}
      >
        <View style={styles.mediaContainer}>
          <View style={styles.placeholderImage}>
            <Text style={styles.placeholderText}>📷</Text>
          </View>
        </View>

        <View style={styles.overlay}>
          <SafeAreaView style={styles.safeArea} edges={['top']}>
            <View style={styles.topBar}>
              <View style={styles.topLeft}>
                <Pressable
                  style={({ pressed }) => [
                    styles.iconButton,
                    pressed && styles.buttonPressed,
                  ]}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    closeViewer();
                    router.back();
                  }}
                >
                  <X size={24} color={colors.text} />
                </Pressable>
              </View>
              
              <View style={styles.userInfo}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {currentMoment.user.displayName[0].toUpperCase()}
                  </Text>
                </View>
                <View>
                  <Text style={styles.displayName}>{currentMoment.user.displayName}</Text>
                  <Text style={styles.timeText}>{timeAgo}</Text>
                </View>
              </View>

              <View style={styles.topRight}>
                <Pressable
                  style={({ pressed }) => [
                    styles.iconButton,
                    pressed && styles.buttonPressed,
                  ]}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    console.log('Open options');
                  }}
                >
                  <MoreHorizontal size={24} color={colors.text} />
                </Pressable>
              </View>
            </View>
          </SafeAreaView>

          <SafeAreaView style={styles.bottomArea} edges={['bottom']}>
            {currentMoment.caption && (
              <View style={styles.reactionOverlay}>
                <Text style={styles.reactionEmoji}>😋</Text>
              </View>
            )}

            <View style={styles.inputSection}>
              <TextInput
                style={styles.replyInput}
                value={replyText}
                onChangeText={setReplyText}
                placeholder="Send message..."
                placeholderTextColor={colors.textSecondary}
                returnKeyType="send"
                onSubmitEditing={handleSendReply}
              />
              
              <View style={styles.quickReactions}>
                {quickReactions.map((emoji, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.reactionButton}
                    onPress={() => handleReactionPress(emoji)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.reactionEmoji}>{emoji}</Text>
                  </TouchableOpacity>
                ))}
                <TouchableOpacity
                  style={styles.reactionButton}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    console.log('Open emoji picker');
                  }}
                  activeOpacity={0.7}
                >
                  <Smile size={24} color={colors.text} />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.bottomActions}>
              <TouchableOpacity
                style={styles.gridButton}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  router.back();
                }}
                activeOpacity={0.7}
              >
                <Grid3x3 size={28} color={colors.text} />
              </TouchableOpacity>

              <View style={styles.captureButtonContainer}>
                <View style={styles.captureButton}>
                  <View style={styles.captureButtonInner} />
                </View>
              </View>

              <TouchableOpacity
                style={styles.moreButton}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  console.log('Open more options');
                }}
                activeOpacity={0.7}
              >
                <MoreHorizontal size={28} color={colors.text} />
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  momentContainer: {
    flex: 1,
  },
  mediaContainer: {
    flex: 1,
  },
  placeholderImage: {
    flex: 1,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    fontSize: 80,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'space-between',
  },
  safeArea: {
    width: '100%',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  topLeft: {
    width: 80,
  },
  topRight: {
    width: 80,
    alignItems: 'flex-end',
  },
  iconButton: {
    width: 52,
    height: 52,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userInfo: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    color: colors.text,
  },
  displayName: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
    color: colors.text,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  timeText: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 2,
  },
  buttonPressed: {
    opacity: 0.6,
  },
  bottomArea: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    gap: spacing.lg,
  },
  reactionOverlay: {
    alignSelf: 'center',
    marginBottom: spacing.md,
  },
  inputSection: {
    gap: spacing.md,
  },
  replyInput: {
    height: 48,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    paddingHorizontal: spacing.lg,
    fontSize: typography.sizes.base,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
  quickReactions: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.md,
  },
  reactionButton: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reactionEmoji: {
    fontSize: 28,
  },
  bottomActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
  },
  gridButton: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureButtonContainer: {
    alignItems: 'center',
  },
  captureButton: {
    width: 72,
    height: 72,
    borderRadius: borderRadius.full,
    borderWidth: 4,
    borderColor: colors.primary,
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureButtonInner: {
    flex: 1,
    width: '100%',
    borderRadius: borderRadius.full,
    backgroundColor: colors.text,
  },
  moreButton: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
