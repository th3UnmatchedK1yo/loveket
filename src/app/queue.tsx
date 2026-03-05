import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { X, Loader, CheckCircle2, XCircle, RotateCcw, Trash2 } from 'lucide-react-native';
import { colors, spacing, typography, borderRadius } from '../constants/theme';
import { useUploadQueue } from '../stores/UploadQueueContext';
import * as Haptics from 'expo-haptics';

export default function QueueScreen() {
  const { queue, retryUpload, removeFromQueue, clearCompleted } = useUploadQueue();

  const completedCount = queue.filter(item => item.status === 'done').length;

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <Text style={styles.title}>Upload Queue</Text>
          <Pressable
            style={({ pressed }) => [
              styles.closeButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.back();
            }}
          >
            <X size={22} color={colors.text} />
          </Pressable>
        </View>

        {completedCount > 0 && (
          <View style={styles.actionsBar}>
            <Pressable
              style={({ pressed }) => [
                styles.clearButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                clearCompleted();
              }}
            >
              <Text style={styles.clearButtonText}>
                Clear {completedCount} completed
              </Text>
            </Pressable>
          </View>
        )}

        <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
          {queue.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No uploads in queue</Text>
            </View>
          ) : (
            queue.map(item => (
              <View key={item.id} style={styles.item}>
                <View style={styles.itemLeft}>
                  <View style={styles.iconWrapper}>
                    {item.status === 'uploading' && (
                      <Loader size={24} color={colors.primary} />
                    )}
                    {item.status === 'done' && (
                      <CheckCircle2 size={24} color={colors.success} />
                    )}
                    {item.status === 'failed' && (
                      <XCircle size={24} color={colors.error} />
                    )}
                  </View>

                  <View style={styles.itemInfo}>
                    <Text style={styles.itemCaption} numberOfLines={1}>
                      {item.caption || 'Moment'}
                    </Text>
                    <Text style={styles.itemStatus}>
                      {item.status === 'uploading' && `Uploading ${item.progress}%`}
                      {item.status === 'done' && 'Upload complete'}
                      {item.status === 'failed' && (item.error || 'Upload failed')}
                    </Text>
                  </View>
                </View>

                {item.status === 'uploading' && (
                  <View style={styles.progressBar}>
                    <View style={[styles.progressFill, { width: `${item.progress}%` }]} />
                  </View>
                )}

                <View style={styles.itemActions}>
                  {item.status === 'failed' && (
                    <Pressable
                      style={({ pressed }) => [
                        styles.actionButton,
                        pressed && styles.buttonPressed,
                      ]}
                      onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        retryUpload(item.id);
                      }}
                    >
                      <RotateCcw size={18} color={colors.text} />
                      <Text style={styles.actionButtonText}>Retry</Text>
                    </Pressable>
                  )}

                  <Pressable
                    style={({ pressed }) => [
                      styles.actionButton,
                      styles.actionButtonDanger,
                      pressed && styles.buttonPressed,
                    ]}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      removeFromQueue(item.id);
                    }}
                  >
                    <Trash2 size={18} color={colors.error} />
                  </Pressable>
                </View>
              </View>
            ))
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  title: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.bold,
    color: colors.text,
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.6,
  },
  actionsBar: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  clearButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignSelf: 'flex-start',
  },
  clearButtonText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium,
    color: colors.text,
  },
  list: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  emptyContainer: {
    paddingTop: 100,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: typography.sizes.base,
    color: colors.textSecondary,
  },
  item: {
    marginBottom: spacing.md,
    padding: spacing.lg,
    borderRadius: borderRadius.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconWrapper: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemInfo: {
    flex: 1,
    gap: 4,
  },
  itemCaption: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.medium,
    color: colors.text,
  },
  itemStatus: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
  progressBar: {
    height: 4,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surfaceElevated,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: borderRadius.full,
    backgroundColor: colors.primary,
  },
  itemActions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surfaceElevated,
  },
  actionButtonDanger: {
    backgroundColor: 'rgba(255, 59, 48, 0.15)',
  },
  actionButtonText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium,
    color: colors.text,
  },
});
