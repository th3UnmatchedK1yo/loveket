import { useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, Redirect } from 'expo-router';
import { Camera, MessageCircle, Image as ImageIcon, RefreshCw } from 'lucide-react-native';
import { colors, spacing, typography, borderRadius } from '../constants/theme';
import { useAuth } from '../stores/AuthContext';
import { useMoments } from '../stores/MomentsContext';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function HomeScreen() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const { moments } = useMoments();
  const scrollY = useRef(new Animated.Value(0)).current;

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  if (!isAuthenticated) {
    return <Redirect href="/welcome" />;
  }

  const handleCapture = () => {
    console.log('Open camera');
  };

  const handleGallery = () => {
    console.log('Open gallery');
  };

  const handleFlipCamera = () => {
    console.log('Flip camera');
  };

  const handleFilterPress = () => {
    router.push('/modal');
  };

  const handleMessagesPress = () => {
    router.push('/messages');
  };

  const handleProfilePress = () => {
    router.push('/profile');
  };

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const cameraScale = scrollY.interpolate({
    inputRange: [0, 300],
    outputRange: [1, 0.8],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.profileButton}
            onPress={handleProfilePress}
            activeOpacity={0.7}
          >
            <View style={styles.avatarContainer}>
              <Text style={styles.avatarText}>
                {user?.displayName?.charAt(0) || 'U'}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.filterButton}
            onPress={handleFilterPress}
            activeOpacity={0.7}
          >
            <Camera size={20} color={colors.text} />
            <Text style={styles.filterText}>2 Friends</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.messagesButton}
            onPress={handleMessagesPress}
            activeOpacity={0.7}
          >
            <MessageCircle size={24} color={colors.text} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      <Animated.ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
      >
        <Animated.View 
          style={[
            styles.cameraSection,
            { 
              opacity: headerOpacity,
              transform: [{ scale: cameraScale }]
            }
          ]}
        >
          <View style={styles.photoPlaceholder}>
            <Camera size={48} color={colors.textTertiary} />
            <Text style={styles.placeholderText}>Capture a moment</Text>
          </View>

          <View style={styles.cameraControls}>
            <TouchableOpacity 
              style={styles.controlButton}
              onPress={handleGallery}
              activeOpacity={0.7}
            >
              <ImageIcon size={28} color={colors.text} />
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.captureButton}
              onPress={handleCapture}
              activeOpacity={0.8}
            >
              <View style={styles.captureButtonInner} />
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.controlButton}
              onPress={handleFlipCamera}
              activeOpacity={0.7}
            >
              <RefreshCw size={28} color={colors.text} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.historyButton} activeOpacity={0.7}>
            <Text style={styles.historyText}>History</Text>
            <View style={styles.chevronDown}>
              <Text style={styles.chevronText}>▼</Text>
            </View>
          </TouchableOpacity>
        </Animated.View>

        <View style={styles.feedSection}>
          <Text style={styles.feedTitle}>Friends&apos; Moments</Text>
          {moments.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No moments yet</Text>
              <Text style={styles.emptySubtext}>
                Be the first to share a moment!
              </Text>
            </View>
          ) : (
            moments.map((moment) => (
              <TouchableOpacity
                key={moment.id}
                style={styles.momentCard}
                onPress={() => router.push(`/viewer?id=${moment.id}`)}
                activeOpacity={0.9}
              >
                <View style={styles.momentImagePlaceholder}>
                  <Text style={styles.momentTime}>
                    {new Date(moment.createdAt).toLocaleDateString()}
                  </Text>
                </View>
                <View style={styles.momentInfo}>
                  <View style={styles.momentUserAvatar}>
                    <Text style={styles.momentUserText}>
                      {moment.user.displayName.charAt(0)}
                    </Text>
                  </View>
                  <View style={styles.momentUserInfo}>
                    <Text style={styles.momentUserName}>
                      {moment.user.displayName}
                    </Text>
                    <Text style={styles.momentCaption} numberOfLines={1}>
                      {moment.caption || 'No caption'}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    fontSize: typography.sizes.base,
    color: colors.textSecondary,
    fontWeight: typography.weights.medium,
  },
  safeArea: {
    zIndex: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  profileButton: {
    width: 52,
    height: 52,
  },
  avatarContainer: {
    width: 52,
    height: 52,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    color: colors.text,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.xl,
  },
  filterText: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
    color: colors.text,
  },
  messagesButton: {
    width: 52,
    height: 52,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xxxl,
  },
  cameraSection: {
    minHeight: SCREEN_HEIGHT - 200,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    justifyContent: 'center',
  },
  photoPlaceholder: {
    aspectRatio: 3 / 4,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
    overflow: 'hidden',
  },
  placeholderText: {
    fontSize: typography.sizes.base,
    color: colors.textTertiary,
    marginTop: spacing.md,
    fontWeight: typography.weights.medium,
  },
  cameraControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.xl,
  },
  controlButton: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureButton: {
    width: 80,
    height: 80,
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
  historyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  historyText: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
    color: colors.text,
  },
  chevronDown: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chevronText: {
    fontSize: 10,
    color: colors.text,
  },
  feedSection: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xxxl,
  },
  feedTitle: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.bold,
    color: colors.text,
    marginBottom: spacing.lg,
  },
  emptyState: {
    paddingVertical: spacing.xxxl * 2,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  emptySubtext: {
    fontSize: typography.sizes.base,
    color: colors.textTertiary,
  },
  momentCard: {
    marginBottom: spacing.xl,
    borderRadius: borderRadius.xxl,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  momentImagePlaceholder: {
    aspectRatio: 3 / 4,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  momentTime: {
    fontSize: typography.sizes.sm,
    color: colors.textTertiary,
    fontWeight: typography.weights.medium,
  },
  momentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.md,
  },
  momentUserAvatar: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  momentUserText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    color: colors.text,
  },
  momentUserInfo: {
    flex: 1,
  },
  momentUserName: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
    color: colors.text,
    marginBottom: 2,
  },
  momentCaption: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
});
