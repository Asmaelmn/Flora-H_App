import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, userProfile } from '../data/mockData';

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Header Card */}
      <View style={styles.headerCard}>
        <View style={styles.avatarContainer}>
          <Ionicons name="person-circle" size={80} color={COLORS.primary} />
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

      {/* Health Profile */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Health Profile</Text>
        <View style={styles.card}>
          <View style={styles.riskFactorRow}>
            <Ionicons name="fitness" size={20} color={COLORS.secondary} />
            <Text style={styles.riskFactorLabel}>Family History:</Text>
            <Text style={styles.riskFactorValue}>
              {userProfile.riskFactors.familyHistory ? 'Yes' : 'No'}
            </Text>
          </View>
          <View style={styles.riskFactorRow}>
            <Ionicons name="calendar" size={20} color={COLORS.secondary} />
            <Text style={styles.riskFactorLabel}>Previous Screening:</Text>
            <Text style={styles.riskFactorValue}>
              {userProfile.riskFactors.previousScreening}
            </Text>
          </View>
          <View style={styles.riskFactorRow}>
            <Ionicons name="clipboard" size={20} color={COLORS.secondary} />
            <Text style={styles.riskFactorLabel}>Symptoms:</Text>
            <Text style={styles.riskFactorValue}>
              {userProfile.riskFactors.symptoms}
            </Text>
          </View>
        </View>
      </View>

      {/* Next Screening */}
      <View style={styles.section}>
        <View style={styles.nextScreeningCard}>
          <Ionicons name="calendar-outline" size={32} color={COLORS.white} />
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
        <TouchableOpacity style={styles.secondaryButton}>
          <Ionicons name="settings-outline" size={20} color={COLORS.primary} />
          <Text style={styles.secondaryButtonText}>Settings</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bottomPadding} />
    </ScrollView>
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
  },
  headerCard: {
    backgroundColor: COLORS.white,
    padding: 24,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  avatarContainer: {
    marginBottom: 12,
  },
  userName: {
    fontSize: 24,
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
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 12,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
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
  },
  infoValue: {
    fontSize: 16,
    color: COLORS.text,
  },
  multilineText: {
    lineHeight: 22,
  },
  riskFactorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F7FAFC',
  },
  riskFactorLabel: {
    fontSize: 14,
    color: COLORS.text,
    marginLeft: 12,
    flex: 1,
    fontWeight: '500',
  },
  riskFactorValue: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  nextScreeningCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  nextScreeningLabel: {
    fontSize: 14,
    color: COLORS.white,
    marginTop: 12,
    opacity: 0.9,
  },
  nextScreeningDate: {
    fontSize: 22,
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
    borderRadius: 12,
    marginBottom: 12,
  },
  editButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  secondaryButton: {
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  secondaryButtonText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  bottomPadding: {
    height: 32,
  },
});
