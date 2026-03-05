import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { CheckCircle2, XCircle, Loader, ChevronRight } from 'lucide-react-native';
import { colors, spacing, typography, borderRadius } from '../constants/theme';
import { useUploadQueue } from '../stores/UploadQueueContext';
import * as Haptics from 'expo-haptics';

export default function UploadQueueSection() {
  const { queue } = useUploadQueue();

  if (queue.length === 0) return null;

  const activeUploads = queue.filter(item => item.status === 'uploading' || item.status === 'failed');
  const hasActiveUploads = activeUploads.length > 0;

  if (!hasActiveUploads) return null;

  return (
    <View style={styles.container}>
      <Pressable
        style={({ pressed }) => [
          styles.header,
          pressed && styles.headerPressed,
        ]}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          router.push('/queue');
        }}
      >
        <View style={styles.headerLeft}>
          <Text style={styles.title}>Uploading</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{activeUploads.length}</Text>
          </View>
        </View>
        <ChevronRight size={20} color={colors.textSecondary} />
      </Pressable>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.list}>
        {activeUploads.map(item => (
          <Pressable
            key={item.id}
            style={({ pressed }) => [
              styles.item,
              pressed && styles.itemPressed,
            ]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push('/queue');
            }}
          >
            <View style={styles.thumbnail}>
              {item.status === 'uploading' && (
                <>
                  <View style={[styles.progressBar, { width: `${item.progress}%` }]} />
                  <Loader size={24} color={colors.text} />
                </>
              )}
              {item.status === 'done' && (
                <CheckCircle2 size={24} color={colors.success} />
              )}
              {item.status === 'failed' && (
                <XCircle size={24} color={colors.error} />
              )}
            </View>
            <Text style={styles.status} numberOfLines={1}>
              {item.status === 'uploading' && `${item.progress}%`}
              {item.status === 'done' && 'Done'}
              {item.status === 'failed' && 'Failed'}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
  },
  headerPressed: {
    opacity: 0.8,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
    color: colors.text,
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.full,
    backgroundColor: colors.primary,
  },
  badgeText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
    color: colors.background,
  },
  list: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  item: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  itemPressed: {
    opacity: 0.8,
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  progressBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 184, 0, 0.2)',
  },
  status: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.medium,
    color: colors.textSecondary,
    maxWidth: 80,
  },
});
