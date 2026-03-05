import { useState } from 'react';
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { Search, X, MessageCircle } from 'lucide-react-native';
import { colors, spacing, typography, borderRadius } from '../constants/theme';

const mockFriends = [
  { id: '1', name: 'hiuv hh', avatar: 'H' },
  { id: '2', name: "l'amour de ma vie", avatar: 'L' },
];

const socialApps = [
  { id: 'messenger', name: 'Messenger', icon: '💬', color: '#0084FF' },
  { id: 'zalo', name: 'Zalo', icon: '💭', color: '#0068FF' },
  { id: 'instagram', name: 'Insta', icon: '📷', color: '#E4405F' },
  { id: 'other', name: 'Other', icon: '📤', color: colors.textSecondary },
];

export default function ModalScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleRemoveFriend = (friendId: string) => {
    console.log('Remove friend:', friendId);
  };

  const handleSocialAppPress = (appId: string) => {
    console.log('Open social app:', appId);
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={true}
      onRequestClose={() => router.back()}
    >
      <Pressable style={styles.overlay} onPress={() => router.back()}>
        <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
          <View style={styles.dragHandle} />
          
          <View style={styles.header}>
            <Text style={styles.title}>Your Friends</Text>
            <Text style={styles.subtitle}>
              {mockFriends.length} / 20 friends added
            </Text>
          </View>

          <View style={styles.searchContainer}>
            <Search size={20} color={colors.textSecondary} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Add a new friend"
              placeholderTextColor={colors.textTertiary}
            />
          </View>

          <ScrollView 
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Find friends from other apps</Text>
              
              <View style={styles.socialApps}>
                {socialApps.map((app) => (
                  <TouchableOpacity
                    key={app.id}
                    style={styles.socialAppButton}
                    onPress={() => handleSocialAppPress(app.id)}
                    activeOpacity={0.7}
                  >
                    <View style={styles.socialAppIcon}>
                      <Text style={styles.socialAppEmoji}>{app.icon}</Text>
                    </View>
                    <Text style={styles.socialAppName}>{app.name}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Your friends</Text>
              
              {mockFriends.map((friend) => (
                <View key={friend.id} style={styles.friendItem}>
                  <View style={styles.friendAvatar}>
                    <Text style={styles.friendAvatarText}>{friend.avatar}</Text>
                  </View>
                  <Text style={styles.friendName}>{friend.name}</Text>
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => handleRemoveFriend(friend.id)}
                    activeOpacity={0.7}
                  >
                    <X size={20} color={colors.text} />
                  </TouchableOpacity>
                </View>
              ))}
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Invite from other apps</Text>
              
              <TouchableOpacity 
                style={styles.inviteButton}
                activeOpacity={0.7}
              >
                <View style={styles.inviteIcon}>
                  <MessageCircle size={24} color={colors.text} />
                </View>
                <Text style={styles.inviteText}>Messenger</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </Pressable>
      </Pressable>

      <StatusBar style={Platform.OS === "ios" ? "light" : "auto"} />
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    maxHeight: '90%',
    paddingTop: spacing.md,
  },
  dragHandle: {
    width: 40,
    height: 4,
    backgroundColor: colors.border,
    borderRadius: borderRadius.full,
    alignSelf: 'center',
    marginBottom: spacing.lg,
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.bold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceElevated,
    borderRadius: borderRadius.lg,
    marginHorizontal: spacing.xl,
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  searchIcon: {
    marginRight: spacing.sm,
  },
  searchInput: {
    flex: 1,
    height: 48,
    fontSize: typography.sizes.base,
    color: colors.text,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.xxxl,
  },
  sectionTitle: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.bold,
    color: colors.text,
    marginBottom: spacing.lg,
  },
  socialApps: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  socialAppButton: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.sm,
  },
  socialAppIcon: {
    width: 64,
    height: 64,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialAppEmoji: {
    fontSize: 32,
  },
  socialAppName: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium,
    color: colors.text,
  },
  friendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  friendAvatar: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  friendAvatarText: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    color: colors.text,
  },
  friendName: {
    flex: 1,
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.medium,
    color: colors.text,
  },
  removeButton: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inviteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.md,
  },
  inviteIcon: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.full,
    backgroundColor: '#0084FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inviteText: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.medium,
    color: colors.text,
  },
});
