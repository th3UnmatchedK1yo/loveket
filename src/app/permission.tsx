import { router } from 'expo-router';
import { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Camera, Image as ImageIcon, Bell, Check } from 'lucide-react-native';
import { colors, spacing, typography, borderRadius } from '../constants/theme';
import * as Haptics from 'expo-haptics';

type PermissionItem = {
  id: string;
  icon: typeof Camera;
  title: string;
  description: string;
  granted: boolean;
};

export default function PermissionsScreen() {
  const [permissions, setPermissions] = useState<PermissionItem[]>([
    {
      id: 'camera',
      icon: Camera,
      title: 'Camera',
      description: 'Capture moments instantly',
      granted: false,
    },
    {
      id: 'photos',
      icon: ImageIcon,
      title: 'Photos',
      description: 'Share from your library',
      granted: false,
    },
    {
      id: 'notifications',
      icon: Bell,
      title: 'Notifications',
      description: 'Stay updated with your friends',
      granted: false,
    },
  ]);

  const requestPermission = async (id: string) => {
    console.log('[Permissions] Requesting permission:', id);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setPermissions(prev =>
      prev.map(p => (p.id === id ? { ...p, granted: true } : p))
    );
  };

  const handleContinue = () => {
    const allGranted = permissions.every(p => p.granted);
    
    if (!allGranted) {
      Alert.alert(
        'Permissions Required',
        'Please grant all permissions for the best experience.',
        [{ text: 'OK' }]
      );
      return;
    }
    
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.replace('/home');
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Quick Setup</Text>
            <Text style={styles.subtitle}>
              Grant permissions for the best experience
            </Text>
          </View>

          <View style={styles.permissionsList}>
            {permissions.map(permission => {
              const Icon = permission.icon;
              return (
                <Pressable
                  key={permission.id}
                  style={({ pressed }) => [
                    styles.permissionItem,
                    permission.granted && styles.permissionItemGranted,
                    pressed && styles.permissionItemPressed,
                  ]}
                  onPress={() => !permission.granted && requestPermission(permission.id)}
                  disabled={permission.granted}
                >
                  <View style={[
                    styles.iconWrapper,
                    permission.granted && styles.iconWrapperGranted,
                  ]}>
                    <Icon size={24} color={permission.granted ? colors.primary : colors.text} />
                  </View>
                  
                  <View style={styles.permissionInfo}>
                    <Text style={styles.permissionTitle}>{permission.title}</Text>
                    <Text style={styles.permissionDescription}>{permission.description}</Text>
                  </View>

                  {permission.granted ? (
                    <View style={styles.checkmark}>
                      <Check size={20} color={colors.primary} strokeWidth={3} />
                    </View>
                  ) : (
                    <View style={styles.allowButton}>
                      <Text style={styles.allowButtonText}>Allow</Text>
                    </View>
                  )}
                </Pressable>
              );
            })}
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.continueButton,
              pressed && styles.continueButtonPressed,
            ]}
            onPress={handleContinue}
          >
            <Text style={styles.continueButtonText}>Continue to LoveKet</Text>
          </Pressable>
        </View>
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
  content: {
    flex: 1,
    paddingHorizontal: spacing.xxxl,
    paddingTop: spacing.xxxl,
    paddingBottom: spacing.xl,
    justifyContent: 'space-between',
  },
  header: {
    marginBottom: spacing.xxxl,
  },
  title: {
    fontSize: 36,
    fontWeight: typography.weights.bold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  subtitle: {
    fontSize: typography.sizes.base,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  permissionsList: {
    flex: 1,
    gap: spacing.md,
  },
  permissionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: borderRadius.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  permissionItemGranted: {
    backgroundColor: colors.surface,
    borderColor: colors.primary,
  },
  permissionItemPressed: {
    opacity: 0.8,
  },
  iconWrapper: {
    width: 52,
    height: 52,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapperGranted: {
    backgroundColor: 'rgba(255, 184, 0, 0.15)',
  },
  permissionInfo: {
    flex: 1,
    gap: 2,
  },
  permissionTitle: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
    color: colors.text,
  },
  permissionDescription: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
  checkmark: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.full,
    backgroundColor: 'rgba(255, 184, 0, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  allowButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primary,
  },
  allowButtonText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semibold,
    color: colors.text,
  },
  continueButton: {
    height: 56,
    borderRadius: borderRadius.xl,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  continueButtonPressed: {
    opacity: 0.8,
  },
  continueButtonText: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    color: colors.background,
  },
});
