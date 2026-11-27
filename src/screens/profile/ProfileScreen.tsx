import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { AppButton } from '../../components/common/AppButton';
import { AppHeader } from '../../components/common/AppHeader';
import { AppText } from '../../components/common/AppText';
import { Icon } from '../../components/common/Icon';
import { PATIENT_PROFILE } from '../../config/environment';
import { useLocalization } from '../../localization';
import { useAppTheme } from '../../theme/ThemeProvider';
import { RootStackParamList } from '../../types/navigation.types';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  age: number;
  bloodGroup: string;
  careNote: string;
}

const FAMILY_MEMBERS: FamilyMember[] = [
  {
    id: 'fam_1',
    name: 'Savitri Verma',
    relation: 'Mother',
    age: 84,
    bloodGroup: 'O+',
    careNote: 'Cardiology & Knee Care • Dr. Ananya Reddy',
  },
  {
    id: 'fam_2',
    name: 'Lakshmi Verma',
    relation: 'Spouse',
    age: 58,
    bloodGroup: 'B+',
    careNote: 'Diabetes & Thyroid Checkups • Dr. Rahul Sharma',
  },
  {
    id: 'fam_3',
    name: 'Karthik Verma',
    relation: 'Son',
    age: 31,
    bloodGroup: 'B+',
    careNote: 'Annual Preventive Checkup',
  },
];

export const ProfileScreen: React.FC = () => {
  const theme = useAppTheme();
  const { t } = useLocalization();
  const navigation = useNavigation<NavProp>();
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>('self');

  return (
    <View
      testID="profile-screen"
      style={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}>
      <AppHeader
        title={t.profile.screenTitle}
        subtitle={PATIENT_PROFILE.location}
        rightIcon="settings"
        rightAccessibilityLabel={t.settings.screenTitle}
        onRightPress={() => navigation.navigate('Settings')}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: theme.spacing.md,
          gap: theme.spacing.lg,
          paddingBottom: theme.spacing.xxxl,
        }}>
        {/* Primary Patient Card */}
        <View
          style={[
            styles.card,
            theme.shadows.sm,
            {
              backgroundColor: theme.colors.surface,
              borderRadius: theme.borderRadius.lg,
              borderColor: theme.colors.border,
              padding: theme.spacing.md,
            },
          ]}>
          <View style={styles.patientRow}>
            <View
              style={[
                styles.avatarCircle,
                {
                  backgroundColor: theme.colors.primaryLight,
                  borderRadius: theme.borderRadius.pill,
                },
              ]}>
              <AppText variant="h1" color="primary">
                RV
              </AppText>
            </View>

            <View style={{ marginLeft: theme.spacing.md, flex: 1 }}>
              <AppText variant="h1">{PATIENT_PROFILE.name}</AppText>
              <AppText variant="bodySmall" color="textSecondary">
                {PATIENT_PROFILE.age} yrs • Blood Group{' '}
                {PATIENT_PROFILE.bloodGroup}
              </AppText>
              <AppText
                variant="caption"
                color="primary"
                weight="700"
                style={{ marginTop: 4 }}>
                {t.profile.uhidLabel}: {PATIENT_PROFILE.uhid}
              </AppText>
            </View>
          </View>

          <View
            style={[
              styles.contactStrip,
              {
                backgroundColor: theme.colors.surfaceSubtle,
                borderRadius: theme.borderRadius.md,
                padding: theme.spacing.sm,
                marginTop: theme.spacing.md,
              },
            ]}>
            <View style={styles.contactItem}>
              <Icon name="location" size={16} color={theme.colors.primary} />
              <AppText
                variant="bodySmall"
                style={{ marginLeft: theme.spacing.xs }}>
                {PATIENT_PROFILE.location}
              </AppText>
            </View>
          </View>
        </View>

        {/* Family Members Management Section */}
        <View
          style={[
            styles.card,
            theme.shadows.sm,
            {
              backgroundColor: theme.colors.surface,
              borderRadius: theme.borderRadius.lg,
              borderColor: theme.colors.border,
              padding: theme.spacing.md,
            },
          ]}>
          <View style={styles.sectionTitleRow}>
            <Icon name="family" size={22} color={theme.colors.primary} />
            <View style={{ marginLeft: theme.spacing.xs, flex: 1 }}>
              <AppText variant="h2">{t.profile.familyMembersTitle}</AppText>
              <AppText variant="bodySmall" color="textSecondary">
                {t.profile.familySubtitle}
              </AppText>
            </View>
          </View>

          <View
            style={{
              marginTop: theme.spacing.md,
              gap: theme.spacing.sm,
            }}>
            {FAMILY_MEMBERS.map(member => {
              const isSelected = selectedFamilyId === member.id;
              return (
                <Pressable
                  key={member.id}
                  testID={`family-member-${member.id}`}
                  onPress={() => setSelectedFamilyId(member.id)}
                  accessibilityRole="button"
                  accessibilityLabel={`${member.name}, ${member.relation}, ${member.age} years`}
                  style={[
                    styles.familyRow,
                    {
                      backgroundColor: isSelected
                        ? theme.colors.surfaceSubtle
                        : theme.colors.background,
                      borderColor: isSelected
                        ? theme.colors.primary
                        : theme.colors.border,
                      borderRadius: theme.borderRadius.md,
                      padding: theme.spacing.sm,
                    },
                  ]}>
                  <View style={{ flex: 1 }}>
                    <View style={styles.familyHeader}>
                      <AppText variant="subtitle">{member.name}</AppText>
                      <View
                        style={[
                          styles.relationTag,
                          {
                            backgroundColor: theme.colors.primaryLight,
                            borderRadius: theme.borderRadius.pill,
                            paddingHorizontal: 8,
                            paddingVertical: 2,
                            marginLeft: theme.spacing.xs,
                          },
                        ]}>
                        <AppText
                          variant="caption"
                          color="primary"
                          weight="700">
                          {member.relation} • {member.age}y
                        </AppText>
                      </View>
                    </View>
                    <AppText
                      variant="bodySmall"
                      color="textSecondary"
                      style={{ marginTop: 2 }}>
                      {member.careNote}
                    </AppText>
                  </View>

                  <AppButton
                    label={t.bookNow}
                    onPress={() => navigation.navigate('DoctorList')}
                    variant="outline"
                    size="sm"
                  />
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Admin & Developer Settings Entry Card */}
        <Pressable
          testID="open-admin-settings-card"
          onPress={() => navigation.navigate('Settings')}
          accessibilityRole="button"
          accessibilityLabel={t.profile.openSettings}
          style={[
            styles.card,
            styles.settingsCard,
            theme.shadows.sm,
            {
              backgroundColor: theme.colors.surface,
              borderRadius: theme.borderRadius.lg,
              borderColor: theme.colors.primary,
              padding: theme.spacing.md,
            },
          ]}>
          <View
            style={[
              styles.settingsIconBox,
              {
                backgroundColor: theme.colors.primaryLight,
                borderRadius: theme.borderRadius.md,
              },
            ]}>
            <Icon name="settings" size={24} color={theme.colors.primary} />
          </View>

          <View style={{ marginLeft: theme.spacing.md, flex: 1 }}>
            <AppText variant="h3" color="primary">
              {t.profile.openSettings}
            </AppText>
            <AppText
              variant="bodySmall"
              color="textSecondary"
              style={{ marginTop: 2 }}>
              {t.profile.openSettingsSub}
            </AppText>
          </View>

          <Icon
            name="chevron-right"
            size={20}
            color={theme.colors.primary}
          />
        </Pressable>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    borderWidth: 1,
  },
  patientRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 68,
    height: 68,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactStrip: {
    width: '100%',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  familyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
  },
  familyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  relationTag: {
    alignSelf: 'flex-start',
  },
  settingsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
  },
  settingsIconBox: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
