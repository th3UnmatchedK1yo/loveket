import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { X, ChevronRight, Share2, Bell } from 'lucide-react-native';
import { colors, spacing, typography, borderRadius } from '../constants/theme';
import { useAuth } from '../stores/AuthContext';

export default function ProfileScreen() {
  const { user } = useAuth();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [isEditingName, setIsEditingName] = useState(false);

  const handleClose = () => {
    router.back();
  };

  const handleSaveName = () => {
    console.log('Save name:', displayName);
    setIsEditingName(false);
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>
          <TouchableOpacity 
            style={styles.closeButton}
            onPress={handleClose}
            activeOpacity={0.7}
          >
            <X size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.profileSection}>
            <View style={styles.avatarLarge}>
              <Text style={styles.avatarLargeText}>
                {user?.displayName?.charAt(0) || 'U'}
              </Text>
            </View>

            <TouchableOpacity 
              style={styles.editPhotoButton}
              activeOpacity={0.7}
            >
              <Text style={styles.editPhotoText}>Edit Photo</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Account</Text>

            <View style={styles.settingItem}>
              <Text style={styles.settingLabel}>Display Name</Text>
              {isEditingName ? (
                <View style={styles.nameInputContainer}>
                  <TextInput
                    style={styles.nameInput}
                    value={displayName}
                    onChangeText={setDisplayName}
                    autoFocus
                    placeholder="Enter name"
                    placeholderTextColor={colors.textTertiary}
                  />
                  <TouchableOpacity
                    onPress={handleSaveName}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.saveButton}>Save</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <TouchableOpacity
                  style={styles.settingValue}
                  onPress={() => setIsEditingName(true)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.settingValueText}>{displayName}</Text>
                  <ChevronRight size={20} color={colors.textSecondary} />
                </TouchableOpacity>
              )}
            </View>

            <TouchableOpacity 
              style={styles.settingItem}
              activeOpacity={0.7}
            >
              <Text style={styles.settingLabel}>Change Password</Text>
              <ChevronRight size={20} color={colors.textSecondary} />
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.settingItem}
              activeOpacity={0.7}
            >
              <Text style={styles.settingLabel}>Username</Text>
              <View style={styles.settingValue}>
                <Text style={styles.settingValueText}>
                  {user?.username || 'username'}
                </Text>
                <ChevronRight size={20} color={colors.textSecondary} />
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Preferences</Text>

            <View style={styles.settingItem}>
              <View style={styles.settingLabelWithIcon}>
                <Bell size={20} color={colors.text} />
                <Text style={styles.settingLabel}>Notifications</Text>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ 
                  false: colors.border, 
                  true: colors.primary 
                }}
                thumbColor={colors.text}
              />
            </View>

            <TouchableOpacity 
              style={styles.settingItem}
              activeOpacity={0.7}
            >
              <Text style={styles.settingLabel}>Theme</Text>
              <View style={styles.settingValue}>
                <Text style={styles.settingValueText}>Dark</Text>
                <ChevronRight size={20} color={colors.textSecondary} />
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Share</Text>

            <View style={styles.inviteCard}>
              <View style={styles.inviteHeader}>
                <View style={styles.inviteAvatarSmall}>
                  <Text style={styles.inviteAvatarText}>
                    {user?.displayName?.charAt(0) || 'U'}
                  </Text>
                </View>
                <View style={styles.inviteInfo}>
                  <Text style={styles.inviteTitle}>Invite friends to LoveKet!</Text>
                  <Text style={styles.inviteUrl}>loveket.com/{user?.username}</Text>
                </View>
              </View>
              <TouchableOpacity 
                style={styles.shareButton}
                activeOpacity={0.7}
              >
                <Share2 size={20} color={colors.background} />
              </TouchableOpacity>
            </View>

            <TouchableOpacity 
              style={styles.settingItem}
              activeOpacity={0.7}
            >
              <Text style={styles.settingLabel}>Add Widget</Text>
              <ChevronRight size={20} color={colors.textSecondary} />
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.settingItem}
              activeOpacity={0.7}
            >
              <Text style={styles.settingLabel}>How to add widgets</Text>
              <ChevronRight size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <TouchableOpacity 
              style={styles.settingItem}
              activeOpacity={0.7}
            >
              <Text style={styles.settingLabel}>Privacy Policy</Text>
              <ChevronRight size={20} color={colors.textSecondary} />
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.settingItem}
              activeOpacity={0.7}
            >
              <Text style={styles.settingLabel}>Terms of Service</Text>
              <ChevronRight size={20} color={colors.textSecondary} />
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.settingItem}
              activeOpacity={0.7}
            >
              <Text style={[styles.settingLabel, { color: colors.error }]}>
                Sign Out
              </Text>
            </TouchableOpacity>
          </View>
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
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    position: 'relative',
  },
  headerTitle: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    color: colors.text,
  },
  closeButton: {
    position: 'absolute',
    right: spacing.lg,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: spacing.xxxl,
  },
  avatarLarge: {
    width: 120,
    height: 120,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surface,
    borderWidth: 4,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  avatarLargeText: {
    fontSize: 48,
    fontWeight: typography.weights.bold,
    color: colors.text,
  },
  editPhotoButton: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
  },
  editPhotoText: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
    color: colors.primary,
  },
  section: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xxxl,
  },
  sectionTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  settingLabel: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.medium,
    color: colors.text,
  },
  settingLabelWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  settingValue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  settingValueText: {
    fontSize: typography.sizes.base,
    color: colors.textSecondary,
  },
  nameInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
    marginLeft: spacing.lg,
  },
  nameInput: {
    flex: 1,
    fontSize: typography.sizes.base,
    color: colors.text,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.sm,
  },
  saveButton: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
    color: colors.primary,
  },
  inviteCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
  },
  inviteHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
  },
  inviteAvatarSmall: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inviteAvatarText: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.bold,
    color: colors.text,
  },
  inviteInfo: {
    flex: 1,
  },
  inviteTitle: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
    color: colors.text,
    marginBottom: 4,
  },
  inviteUrl: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
  shareButton: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
