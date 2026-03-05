import { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput, ScrollView, Animated } from 'react-native';
import { ChevronDown, Search, Check } from 'lucide-react-native';
import { colors, spacing, typography, borderRadius } from '../constants/theme';
import { useMoments, useFriendsList } from '../stores/MomentsContext';
import type { FriendFilter } from '../types';

export default function FriendFilterDropdown() {
  const { selectedFilter, setSelectedFilter } = useMoments();
  const friends = useFriendsList();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const animatedHeight = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(animatedHeight, {
      toValue: isOpen ? 1 : 0,
      useNativeDriver: false,
      damping: 20,
      stiffness: 200,
    }).start();
  }, [isOpen, animatedHeight]);

  const getFilterLabel = () => {
    if (selectedFilter === 'everyone') return 'Everyone';
    if (selectedFilter === 'you') return 'You';
    const friend = friends.find(f => f.id === selectedFilter);
    return friend?.displayName || 'Everyone';
  };

  const filteredFriends = friends.filter(friend =>
    friend.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    friend.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectFilter = (filter: FriendFilter) => {
    setSelectedFilter(filter);
    setIsOpen(false);
    setSearchQuery('');
  };

  const dropdownHeight = animatedHeight.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 400],
  });

  const opacity = animatedHeight.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  return (
    <View style={styles.container}>
      <Pressable
        style={({ pressed }) => [
          styles.trigger,
          isOpen && styles.triggerOpen,
          pressed && styles.triggerPressed,
        ]}
        onPress={() => setIsOpen(!isOpen)}
      >
        <Text style={styles.triggerText}>{getFilterLabel()}</Text>
        <Animated.View
          style={{
            transform: [{
              rotate: animatedHeight.interpolate({
                inputRange: [0, 1],
                outputRange: ['0deg', '180deg'],
              }),
            }],
          }}
        >
          <ChevronDown size={18} color={colors.text} />
        </Animated.View>
      </Pressable>

      {isOpen && (
        <Animated.View
          style={[
            styles.dropdown,
            {
              maxHeight: dropdownHeight,
              opacity,
            },
          ]}
        >
          <View style={styles.searchContainer}>
            <Search size={18} color={colors.textSecondary} />
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search friends..."
              placeholderTextColor={colors.textTertiary}
              autoCapitalize="none"
            />
          </View>

          <ScrollView style={styles.optionsList} showsVerticalScrollIndicator={false}>
            <Pressable
              style={({ pressed }) => [
                styles.option,
                selectedFilter === 'everyone' && styles.optionSelected,
                pressed && styles.optionPressed,
              ]}
              onPress={() => selectFilter('everyone')}
            >
              <Text style={styles.optionText}>Everyone</Text>
              {selectedFilter === 'everyone' && (
                <Check size={18} color={colors.primary} strokeWidth={3} />
              )}
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.option,
                selectedFilter === 'you' && styles.optionSelected,
                pressed && styles.optionPressed,
              ]}
              onPress={() => selectFilter('you')}
            >
              <Text style={styles.optionText}>You</Text>
              {selectedFilter === 'you' && (
                <Check size={18} color={colors.primary} strokeWidth={3} />
              )}
            </Pressable>

            {filteredFriends.map(friend => (
              <Pressable
                key={friend.id}
                style={({ pressed }) => [
                  styles.option,
                  selectedFilter === friend.id && styles.optionSelected,
                  pressed && styles.optionPressed,
                ]}
                onPress={() => selectFilter(friend.id)}
              >
                <View style={styles.friendOption}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                      {friend.displayName[0].toUpperCase()}
                    </Text>
                  </View>
                  <View>
                    <Text style={styles.optionText}>{friend.displayName}</Text>
                    <Text style={styles.usernameText}>@{friend.username}</Text>
                  </View>
                </View>
                {selectedFilter === friend.id && (
                  <Check size={18} color={colors.primary} strokeWidth={3} />
                )}
              </Pressable>
            ))}
          </ScrollView>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    zIndex: 1000,
  },
  trigger: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm + 2,
    borderRadius: borderRadius.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  triggerOpen: {
    backgroundColor: colors.surfaceElevated,
    borderColor: colors.primary,
  },
  triggerPressed: {
    opacity: 0.7,
  },
  triggerText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semibold,
    color: colors.text,
  },
  dropdown: {
    position: 'absolute',
    top: 48,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  searchInput: {
    flex: 1,
    fontSize: typography.sizes.base,
    color: colors.text,
  },
  optionsList: {
    maxHeight: 300,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md + 2,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  optionSelected: {
    backgroundColor: 'rgba(255, 184, 0, 0.08)',
  },
  optionPressed: {
    opacity: 0.8,
  },
  optionText: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.medium,
    color: colors.text,
  },
  friendOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.full,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    color: colors.text,
  },
  usernameText: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
  },
});
