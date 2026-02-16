import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Platform,
  StatusBar
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, userProfile } from '../data/mockData';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      
      {/* Custom Header */}
      <View style={styles.customHeader}>
        <Text style={styles.headerTitle}>My Profile</Text>
        <TouchableOpacity style={styles.settingsButton}>
          <Ionicons name="settings-outline" size={24} color={COLORS.text} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Card */}
        <View style={styles.headerCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatarCircle}>
              <Ionicons name="person" size={48} color={COLORS.white} />
            </View>
          </View>
          <Text style={styles.userName}>{userProfile.name}</Text>
          <Text style={styles.userAge}>Age: {userProfile.age}</Text>
        </View>

        {/* Personal Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Information</Text>
          <View style={styles.card}>
            <InfoRow icon="mail" label="Email" value={userProfile.email} />
            <InfoRow icon="call" label="Phone" value={userProfile.phone} />
            <InfoRow icon="location" label="Address" value={userProfile.address} multiline />
          </View>
        </View>

        {/* Lab Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Lab Details</Text>
          <View style={styles.card}>
            <InfoRow icon="medkit" label="Lab Name" value={userProfile.labName} />
            <InfoRow icon="navigate" label="Lab Address" value={userProfile.labAddress} multiline />
          </View>
        </View>

        {/* Health Profile - FIXED */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Health Profile</Text>
          <View style={styles.card}>
            {/* Family History */}
            <View style={styles.healthItem}>
              <View style={styles.healthHeader}>
                <Ionicons name="people" size={20} color={COLORS.primary} />
                <Text style={styles.healthLabel}>Family History</Text>
              </View>
              <View style={styles.healthContent}>
                <Text style={styles.healthStatus}>
                  {userProfile.riskFactors.familyHistory.hasFamilyHistory ? '⚠️ Yes' : '✓ No'}
                </Text>
                {userProfile.riskFactors.familyHistory.hasFamilyHistory && (
                  <>
                    <Text style={styles.healthDetail}>
                      {userProfile.riskFactors.familyHistory.details}
                    </Text>
                    <View style={styles.relativesContainer}>
                      {userProfile.riskFactors.familyHistory.relativesAffected.map((relative, index) => (
                        <View key={index} style={styles.relativeBadge}>
                          <Text style={styles.relativeBadgeText}>{relative}</Text>
                        </View>
                      ))}
                    </View>
                  </>
                )}
              </View>
            </View>

            <View style={styles.divider} />

            {/* Current Symptoms */}
            <View style={styles.healthItem}>
              <View style={styles.healthHeader}>
                <Ionicons name="fitness" size={20} color={COLORS.accent} />
                <Text style={styles.healthLabel}>Current Symptoms</Text>
              </View>
              <View style={styles.healthContent}>
                {userProfile.riskFactors.symptoms.current.length > 0 ? (
                  <>
                    <Text style={styles.healthStatus}>
                      {userProfile.riskFactors.symptoms.severity} severity
                    </Text>
                    <View style={styles.symptomsContainer}>
                      {userProfile.riskFactors.symptoms.current.map((symptom, index) => (
                        <View key={index} style={styles.symptomBadge}>
                          <Text style={styles.symptomBadgeText}>• {symptom}</Text>
                        </View>
                      ))}
                    </View>
                    <Text style={styles.healthDetail}>
                      Duration: {userProfile.riskFactors.symptoms.duration}
                    </Text>
                  </>
                ) : (
                  <Text style={styles.healthStatus}>✓ None reported</Text>
                )}
              </View>
            </View>

            <View style={styles.divider} />

            {/* Lifestyle Factors */}
            <View style={styles.healthItem}>
              <View style={styles.healthHeader}>
                <Ionicons name="heart" size={20} color={COLORS.secondary} />
                <Text style={styles.healthLabel}>Lifestyle</Text>
              </View>
              <View style={styles.healthContent}>
                <View style={styles.lifestyleRow}>
                  <Text style={styles.lifestyleLabel}>Smoking:</Text>
                  <Text style={styles.lifestyleValue}>
                    {userProfile.riskFactors.lifestyle.smoking}
                  </Text>
                </View>
                <View style={styles.lifestyleRow}>
                  <Text style={styles.lifestyleLabel}>Alcohol:</Text>
                  <Text style={styles.lifestyleValue}>
                    {userProfile.riskFactors.lifestyle.alcohol}
                  </Text>
                </View>
                <View style={styles.lifestyleRow}>
                  <Text style={styles.lifestyleLabel}>Exercise:</Text>
                  <Text style={styles.lifestyleValue}>
                    {userProfile.riskFactors.lifestyle.exercise}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.divider} />

            {/* Previous Screening - FIXED */}
            <View style={styles.healthItem}>
              <View style={styles.healthHeader}>
                <Ionicons name="document-text" size={20} color={COLORS.primary} />
                <Text style={styles.healthLabel}>Previous Screening</Text>
              </View>
              <View style={styles.healthContent}>
                <View style={styles.lifestyleRow}>
                  <Text style={styles.lifestyleLabel}>Last Test:</Text>
                  <Text style={styles.lifestyleValue}>
                    {new Date(userProfile.riskFactors.previousScreening.lastDate).toLocaleDateString('en-US', {
                      month: 'short',
                      year: 'numeric'
                    })}
                  </Text>
                </View>
                <View style={styles.lifestyleRow}>
                  <Text style={styles.lifestyleLabel}>Result:</Text>
                  <Text style={styles.lifestyleValue}>
                    {userProfile.riskFactors.previousScreening.result}
                  </Text>
                </View>
                <View style={styles.lifestyleRow}>
                  <Text style={styles.lifestyleLabel}>Frequency:</Text>
                  <Text style={styles.lifestyleValue}>
                    {userProfile.riskFactors.previousScreening.frequency}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.divider} />

            {/* Overall Risk Score */}
            <View style={styles.riskScoreCard}>
              <Text style={styles.riskScoreLabel}>Overall Risk Assessment</Text>
              <Text style={[
                styles.riskScoreValue,
                userProfile.riskFactors.riskScore === 'Low' && { color: COLORS.success },
                userProfile.riskFactors.riskScore === 'Moderate' && { color: COLORS.warning },
                userProfile.riskFactors.riskScore === 'High' && { color: COLORS.danger },
              ]}>
                {userProfile.riskFactors.riskScore} Risk
              </Text>
            </View>
          </View>
        </View>

        {/* Next Screening */}
        <View style={styles.section}>
          <View style={styles.nextScreeningCard}>
            <Ionicons name="calendar" size={32} color={COLORS.white} />
            <Text style={styles.nextScreeningLabel}>Next Screening Due</Text>
            <Text style={styles.nextScreeningDate}>
              {new Date(userProfile.nextScreeningDate).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric'
              })}
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.editButton}>
            <Ionicons name="create-outline" size={20} color={COLORS.white} />
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Padding for tab bar */}
        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
  );
}

const InfoRow = ({ icon, label, value, multiline }) => (
  <View style={styles.infoRow}>
    <Ionicons name={icon} size={20} color={COLORS.primary} />
    <View style={styles.infoTextContainer}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={[styles.infoValue, multiline && styles.multilineText]}>{value}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  customHeader: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 50 : 16,
    paddingBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  settingsButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  headerCard: {
    backgroundColor: COLORS.white,
    padding: 32,
    alignItems: 'center',
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatarCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  userName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  userAge: {
    fontSize: 16,
    color: COLORS.gray,
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 12,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F7FAFC',
  },
  infoTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: COLORS.gray,
    marginBottom: 4,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoValue: {
    fontSize: 15,
    color: COLORS.text,
  },
  multilineText: {
    lineHeight: 22,
  },
  healthItem: {
    paddingVertical: 8,
  },
  healthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  healthLabel: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
    marginLeft: 8,
  },
  healthContent: {
    marginLeft: 28,
  },
  healthStatus: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
  },
  healthDetail: {
    fontSize: 13,
    color: COLORS.gray,
    lineHeight: 20,
    marginTop: 4,
  },
  relativesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  relativeBadge: {
    backgroundColor: '#FFE5EC',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  relativeBadgeText: {
    fontSize: 12,
    color: COLORS.accent,
    fontWeight: '600',
  },
  symptomsContainer: {
    marginTop: 4,
  },
  symptomBadge: {
    marginBottom: 4,
  },
  symptomBadgeText: {
    fontSize: 13,
    color: COLORS.text,
    lineHeight: 20,
  },
  lifestyleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  lifestyleLabel: {
    fontSize: 13,
    color: COLORS.gray,
  },
  lifestyleValue: {
    fontSize: 13,
    color: COLORS.text,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginVertical: 16,
  },
  riskScoreCard: {
    backgroundColor: '#F0E7FF',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  riskScoreLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  riskScoreValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  nextScreeningCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    padding: 28,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 5,
  },
  nextScreeningLabel: {
    fontSize: 14,
    color: COLORS.white,
    marginTop: 12,
    opacity: 0.9,
  },
  nextScreeningDate: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
    marginTop: 8,
  },
  editButton: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  editButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  bottomPadding: {
    height: 40,
  },
});
