import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { Home, Plus, User, X, Grid3x3 } from 'lucide-react-native';
import { colors, spacing, borderRadius } from '../constants/theme';
import { useViewer } from '../stores/ViewerContext';
import * as Haptics from 'expo-haptics';

type BottomMenuProps = {
  activeRoute?: 'home' | 'profile';
};

export default function BottomMenu({ activeRoute = 'home' }: BottomMenuProps) {
  const { isViewerOpen, closeViewer } = useViewer();

  const handlePress = (action: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    if (action === 'close') {
      closeViewer();
    } else if (action === 'capture') {
      console.log('[BottomMenu] Capture moment');
    } else if (action === 'home') {
      router.push('/home');
    } else if (action === 'profile') {
      console.log('[BottomMenu] Navigate to profile');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.menu}>
        {isViewerOpen ? (
          <>
            <Pressable
              style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
              ]}
              onPress={() => handlePress('close')}
            >
              <X size={22} color={colors.text} />
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.centerButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={() => handlePress('home')}
            >
              <View style={styles.centerButtonInner}>
                <Grid3x3 size={24} color={colors.background} />
              </View>
            </Pressable>

            <View style={styles.button} />
          </>
        ) : (
          <>
            <Pressable
              style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
              ]}
              onPress={() => handlePress('home')}
            >
              <Home
                size={22}
                color={activeRoute === 'home' ? colors.primary : colors.textSecondary}
                strokeWidth={activeRoute === 'home' ? 2.5 : 2}
              />
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.centerButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={() => handlePress('capture')}
            >
              <View style={styles.centerButtonInner}>
                <Plus size={28} color={colors.background} strokeWidth={3} />
              </View>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
              ]}
              onPress={() => handlePress('profile')}
            >
              <User
                size={22}
                color={activeRoute === 'profile' ? colors.primary : colors.textSecondary}
                strokeWidth={activeRoute === 'profile' ? 2.5 : 2}
              />
            </Pressable>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: spacing.xxxl,
    paddingHorizontal: spacing.lg,
    backgroundColor: 'transparent',
  },
  menu: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.overlayBlur,
    borderRadius: borderRadius.xxl,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  button: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerButton: {
    width: 68,
    height: 68,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: spacing.lg,
  },
  centerButtonInner: {
    width: 64,
    height: 64,
    borderRadius: borderRadius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonPressed: {
    opacity: 0.6,
  },
});
