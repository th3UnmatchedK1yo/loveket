import { useCallback } from 'react';
import { View, Text, StyleSheet, Pressable, FlatList, Dimensions, ActivityIndicator } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Lock } from 'lucide-react-native';
import { colors, spacing, typography, borderRadius } from '../constants/theme';
import { useMoments } from '../stores/MomentsContext';
import { useViewer } from '../stores/ViewerContext';
import type { Moment } from '../types';

const { width } = Dimensions.get('window');
const GRID_SPACING = spacing.xs;
const NUM_COLUMNS = 3;
const ITEM_SIZE = (width - (NUM_COLUMNS + 1) * GRID_SPACING) / NUM_COLUMNS;

export default function MomentsGrid() {
  const { moments, isLoading, loadMore } = useMoments();
  const { openViewer } = useViewer();

  const renderItem = useCallback(({ item, index }: { item: Moment; index: number }) => (
    <Pressable
      style={({ pressed }) => [
        styles.gridItem,
        pressed && styles.gridItemPressed,
      ]}
      onPress={() => {
        openViewer(item, index);
        router.push('/viewer');
      }}
    >
      <Image
        source={{ uri: item.media.thumbnailUrl || item.media.url }}
        style={styles.thumbnail}
        contentFit="cover"
        transition={200}
      />
      {item.isPrivate && (
        <View style={styles.privateBadge}>
          <Lock size={12} color={colors.text} />
        </View>
      )}
    </Pressable>
  ), [openViewer]);

  const renderSkeleton = useCallback(() => (
    <View style={styles.skeleton} />
  ), []);

  const renderFooter = useCallback(() => {
    if (!isLoading) return null;
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="small" color={colors.primary} />
      </View>
    );
  }, [isLoading]);

  const renderEmpty = useCallback(() => {
    if (isLoading) {
      return (
        <View style={styles.emptyContainer}>
          <FlatList
            data={Array(9).fill(null)}
            renderItem={renderSkeleton}
            keyExtractor={(_, index) => `skeleton-${index}`}
            numColumns={NUM_COLUMNS}
            columnWrapperStyle={styles.row}
            scrollEnabled={false}
          />
        </View>
      );
    }

    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No moments yet</Text>
        <Text style={styles.emptySubtext}>Start sharing with your friends!</Text>
      </View>
    );
  }, [isLoading, renderSkeleton]);

  return (
    <FlatList
      data={moments}
      renderItem={renderItem}
      keyExtractor={item => item.id}
      numColumns={NUM_COLUMNS}
      columnWrapperStyle={styles.row}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
      onEndReached={loadMore}
      onEndReachedThreshold={0.5}
      ListFooterComponent={renderFooter}
      ListEmptyComponent={renderEmpty}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: GRID_SPACING,
    paddingBottom: 100,
  },
  row: {
    gap: GRID_SPACING,
    marginBottom: GRID_SPACING,
  },
  gridItem: {
    width: ITEM_SIZE,
    height: ITEM_SIZE,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    backgroundColor: colors.surface,
    position: 'relative',
  },
  gridItemPressed: {
    opacity: 0.8,
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  privateBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 24,
    height: 24,
    borderRadius: borderRadius.full,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
  },
  skeleton: {
    width: ITEM_SIZE,
    height: ITEM_SIZE,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
  },
  footer: {
    paddingVertical: spacing.xl,
    alignItems: 'center',
  },
  emptyContainer: {
    paddingTop: 80,
    alignItems: 'center',
    gap: spacing.md,
  },
  emptyText: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.semibold,
    color: colors.text,
  },
  emptySubtext: {
    fontSize: typography.sizes.base,
    color: colors.textSecondary,
  },
});
