import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
    Alert,
    Modal,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { COLORS, userProfile } from '../data/mockData';

export default function ProfileScreen() {
  const [showEditModal, setShowEditModal] = useState(false);
  const [profileImage, setProfileImage] = useState(null);

  // Personal
  const [editName, setEditName] = useState(userProfile.name);
  const [editAge, setEditAge] = useState(String(userProfile.age));
  const [editLocation, setEditLocation] = useState(userProfile.location);
  const [editEmail, setEditEmail] = useState(userProfile.email);
  const [editPhone, setEditPhone] = useState(userProfile.phone);
  const [editAddress, setEditAddress] = useState(userProfile.address);

  // Lab
  const [editLabName, setEditLabName] = useState(userProfile.labName);
  const [editLabAddress, setEditLabAddress] = useState(userProfile.labAddress);

  // Family history
  const [editHasFamilyHistory, setEditHasFamilyHistory] = useState(userProfile.riskFactors.familyHistory.hasFamilyHistory);
  const [editFamilyDetails, setEditFamilyDetails] = useState(userProfile.riskFactors.familyHistory.details);
  const [editRelatives, setEditRelatives] = useState(userProfile.riskFactors.familyHistory.relativesAffected.join(', '));

  // Symptoms
  const [editSymptoms, setEditSymptoms] = useState(userProfile.riskFactors.symptoms.current.join(', '));
  const [editSeverity, setEditSeverity] = useState(userProfile.riskFactors.symptoms.severity);
  const [editDuration, setEditDuration] = useState(userProfile.riskFactors.symptoms.duration);

  // Lifestyle
  const [editSmoking, setEditSmoking] = useState(userProfile.riskFactors.lifestyle.smoking);
  const [editAlcohol, setEditAlcohol] = useState(userProfile.riskFactors.lifestyle.alcohol);
  const [editExercise, setEditExercise] = useState(userProfile.riskFactors.lifestyle.exercise);

  // Previous screening
  const [editLastDate, setEditLastDate] = useState(userProfile.riskFactors.previousScreening.lastDate);
  const [editScreeningResult, setEditScreeningResult] = useState(userProfile.riskFactors.previousScreening.result);
  const [editFrequency, setEditFrequency] = useState(userProfile.riskFactors.previousScreening.frequency);

  // Risk & next screening
  const [editRiskScore, setEditRiskScore] = useState(userProfile.riskFactors.riskScore);
  const [editNextScreening, setEditNextScreening] = useState(userProfile.nextScreeningDate);

  const handleSaveProfile = () => {
    userProfile.name = editName;
    userProfile.age = parseInt(editAge) || userProfile.age;
    userProfile.location = editLocation;
    userProfile.email = editEmail;
    userProfile.phone = editPhone;
    userProfile.address = editAddress;
    userProfile.labName = editLabName;
    userProfile.labAddress = editLabAddress;
    userProfile.riskFactors.familyHistory.hasFamilyHistory = editHasFamilyHistory;
    userProfile.riskFactors.familyHistory.details = editFamilyDetails;
    userProfile.riskFactors.familyHistory.relativesAffected = editRelatives.split(',').map(s => s.trim()).filter(Boolean);
    userProfile.riskFactors.symptoms.current = editSymptoms.split(',').map(s => s.trim()).filter(Boolean);
    userProfile.riskFactors.symptoms.severity = editSeverity;
    userProfile.riskFactors.symptoms.duration = editDuration;
    userProfile.riskFactors.lifestyle.smoking = editSmoking;
    userProfile.riskFactors.lifestyle.alcohol = editAlcohol;
    userProfile.riskFactors.lifestyle.exercise = editExercise;
    userProfile.riskFactors.previousScreening.lastDate = editLastDate;
    userProfile.riskFactors.previousScreening.result = editScreeningResult;
    userProfile.riskFactors.previousScreening.frequency = editFrequency;
    userProfile.riskFactors.riskScore = editRiskScore;
    userProfile.nextScreeningDate = editNextScreening;
    setShowEditModal(false);
    Alert.alert('Profile Updated', 'Your profile has been saved successfully.');
  };

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Personal Information */}
      <View style={styles.section}>
        <View style={styles.userInfoCard}>
          <View style={styles.avatarCircle}>
            <Ionicons name="person" size={40} color={COLORS.white} />
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{userProfile.name}</Text>
            <Text style={styles.userAge}>Age {userProfile.age} • {userProfile.location}</Text>
          </View>
        </View>
      </View>

      {/* Contact Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Information</Text>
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
                      <Text key={index} style={styles.symptomText}>• {symptom}</Text>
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

          {/* Lifestyle */}
          <View style={styles.healthItem}>
            <View style={styles.healthHeader}>
              <Ionicons name="heart" size={20} color={COLORS.secondary} />
              <Text style={styles.healthLabel}>Lifestyle</Text>
            </View>
            <View style={styles.healthContent}>
              <View style={styles.lifestyleRow}>
                <Text style={styles.lifestyleLabel}>Smoking:</Text>
                <Text style={styles.lifestyleValue}>{userProfile.riskFactors.lifestyle.smoking}</Text>
              </View>
              <View style={styles.lifestyleRow}>
                <Text style={styles.lifestyleLabel}>Alcohol:</Text>
                <Text style={styles.lifestyleValue}>{userProfile.riskFactors.lifestyle.alcohol}</Text>
              </View>
              <View style={styles.lifestyleRow}>
                <Text style={styles.lifestyleLabel}>Exercise:</Text>
                <Text style={styles.lifestyleValue}>{userProfile.riskFactors.lifestyle.exercise}</Text>
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Previous Screening */}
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
                <Text style={styles.lifestyleValue}>{userProfile.riskFactors.previousScreening.result}</Text>
              </View>
              <View style={styles.lifestyleRow}>
                <Text style={styles.lifestyleLabel}>Frequency:</Text>
                <Text style={styles.lifestyleValue}>{userProfile.riskFactors.previousScreening.frequency}</Text>
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Risk Score */}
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

      {/* Edit Button */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.editButton} onPress={() => setShowEditModal(true)}>
          <Ionicons name="create-outline" size={20} color={COLORS.white} />
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bottomPadding} />

      {/* ── Edit Profile Modal ── */}
      <Modal visible={showEditModal} animationType="slide" presentationStyle="pageSheet">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Edit Profile</Text>
            <TouchableOpacity onPress={() => setShowEditModal(false)}>
              <Ionicons name="close" size={28} color={COLORS.text} />
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>

            <Text style={styles.editSectionLabel}>Personal Information</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Full Name</Text>
              <TextInput style={styles.textInput} value={editName} onChangeText={setEditName} placeholder="Full name" placeholderTextColor={COLORS.gray} />
            </View>
            <View style={styles.inputRow}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
                <Text style={styles.inputLabel}>Age</Text>
                <TextInput style={styles.textInput} value={editAge} onChangeText={setEditAge} keyboardType="number-pad" placeholder="Age" placeholderTextColor={COLORS.gray} />
              </View>
              <View style={[styles.inputGroup, { flex: 2 }]}>
                <Text style={styles.inputLabel}>Location</Text>
                <TextInput style={styles.textInput} value={editLocation} onChangeText={setEditLocation} placeholder="City, Country" placeholderTextColor={COLORS.gray} />
              </View>
            </View>

            <Text style={styles.editSectionLabel}>Contact</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email</Text>
              <TextInput style={styles.textInput} value={editEmail} onChangeText={setEditEmail} keyboardType="email-address" autoCapitalize="none" placeholder="Email address" placeholderTextColor={COLORS.gray} />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Phone</Text>
              <TextInput style={styles.textInput} value={editPhone} onChangeText={setEditPhone} keyboardType="phone-pad" placeholder="Phone number" placeholderTextColor={COLORS.gray} />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Address</Text>
              <TextInput style={[styles.textInput, styles.textInputMultiline]} value={editAddress} onChangeText={setEditAddress} multiline numberOfLines={3} placeholder="Delivery address" placeholderTextColor={COLORS.gray} />
            </View>

            <Text style={styles.editSectionLabel}>Lab Details</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Lab Name</Text>
              <TextInput style={styles.textInput} value={editLabName} onChangeText={setEditLabName} placeholder="Laboratory name" placeholderTextColor={COLORS.gray} />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Lab Address</Text>
              <TextInput style={[styles.textInput, styles.textInputMultiline]} value={editLabAddress} onChangeText={setEditLabAddress} multiline numberOfLines={3} placeholder="Laboratory address" placeholderTextColor={COLORS.gray} />
            </View>

            <Text style={styles.editSectionLabel}>Family History</Text>
            <View style={styles.toggleRow}>
              <Text style={styles.inputLabel}>Family history of cancer</Text>
              <Switch
                value={editHasFamilyHistory}
                onValueChange={setEditHasFamilyHistory}
                trackColor={{ false: '#E0E0E0', true: COLORS.primaryMid }}
                thumbColor={editHasFamilyHistory ? COLORS.primary : '#f4f3f4'}
              />
            </View>
            {editHasFamilyHistory && (
              <>
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Details</Text>
                  <TextInput style={[styles.textInput, styles.textInputMultiline]} value={editFamilyDetails} onChangeText={setEditFamilyDetails} multiline numberOfLines={2} placeholder="e.g. Mother diagnosed with breast cancer at 52" placeholderTextColor={COLORS.gray} />
                </View>
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Relatives affected (comma-separated)</Text>
                  <TextInput style={styles.textInput} value={editRelatives} onChangeText={setEditRelatives} placeholder="e.g. Mother, Maternal Aunt" placeholderTextColor={COLORS.gray} />
                </View>
              </>
            )}

            <Text style={styles.editSectionLabel}>Current Symptoms</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Symptoms (comma-separated, leave blank if none)</Text>
              <TextInput style={[styles.textInput, styles.textInputMultiline]} value={editSymptoms} onChangeText={setEditSymptoms} multiline numberOfLines={2} placeholder="e.g. Irregular periods, Pelvic discomfort" placeholderTextColor={COLORS.gray} />
            </View>
            <View style={styles.inputRow}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
                <Text style={styles.inputLabel}>Severity</Text>
                <TextInput style={styles.textInput} value={editSeverity} onChangeText={setEditSeverity} placeholder="Mild / Moderate / Severe" placeholderTextColor={COLORS.gray} />
              </View>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.inputLabel}>Duration</Text>
                <TextInput style={styles.textInput} value={editDuration} onChangeText={setEditDuration} placeholder="e.g. 3 months" placeholderTextColor={COLORS.gray} />
              </View>
            </View>

            <Text style={styles.editSectionLabel}>Lifestyle</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Smoking</Text>
              <TextInput style={styles.textInput} value={editSmoking} onChangeText={setEditSmoking} placeholder="Never / Former / Occasional / Regular" placeholderTextColor={COLORS.gray} />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Alcohol</Text>
              <TextInput style={styles.textInput} value={editAlcohol} onChangeText={setEditAlcohol} placeholder="Never / Occasionally / Regularly" placeholderTextColor={COLORS.gray} />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Exercise</Text>
              <TextInput style={styles.textInput} value={editExercise} onChangeText={setEditExercise} placeholder="e.g. Regular (3x/week)" placeholderTextColor={COLORS.gray} />
            </View>

            <Text style={styles.editSectionLabel}>Previous Screening</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Last Test Date (YYYY-MM-DD)</Text>
              <TextInput style={styles.textInput} value={editLastDate} onChangeText={setEditLastDate} placeholder="e.g. 2023-08-15" placeholderTextColor={COLORS.gray} />
            </View>
            <View style={styles.inputRow}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
                <Text style={styles.inputLabel}>Result</Text>
                <TextInput style={styles.textInput} value={editScreeningResult} onChangeText={setEditScreeningResult} placeholder="Normal / Abnormal" placeholderTextColor={COLORS.gray} />
              </View>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.inputLabel}>Frequency</Text>
                <TextInput style={styles.textInput} value={editFrequency} onChangeText={setEditFrequency} placeholder="Annual / Biennial" placeholderTextColor={COLORS.gray} />
              </View>
            </View>

            <Text style={styles.editSectionLabel}>Risk & Next Screening</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Risk Score</Text>
              <View style={styles.riskSelector}>
                {['Low', 'Moderate', 'High'].map(level => (
                  <TouchableOpacity
                    key={level}
                    style={[styles.riskOption, editRiskScore === level && styles.riskOptionActive]}
                    onPress={() => setEditRiskScore(level)}
                  >
                    <Text style={[styles.riskOptionText, editRiskScore === level && styles.riskOptionTextActive]}>{level}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Next Screening Date (YYYY-MM-DD)</Text>
              <TextInput style={styles.textInput} value={editNextScreening} onChangeText={setEditNextScreening} placeholder="e.g. 2026-05-15" placeholderTextColor={COLORS.gray} />
            </View>
            <TouchableOpacity style={styles.saveButton} onPress={handleSaveProfile}>
              <Ionicons name="checkmark-circle" size={20} color={COLORS.white} style={{ marginRight: 8 }} />
              <Text style={styles.saveButtonText}>Save Changes</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelButton} onPress={() => setShowEditModal(false)}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </Modal>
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
  scrollContent: {
    paddingBottom: 100,
    paddingTop: 16,
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  userInfoCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  avatarCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    position: 'relative',
  },
  avatarInitials: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  avatarImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  avatarEditBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.text,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.white,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  userAge: {
    fontSize: 14,
    color: COLORS.gray,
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
  symptomText: {
    fontSize: 13,
    color: COLORS.text,
    lineHeight: 20,
    marginBottom: 4,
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
    flexWrap: 'wrap',
  },
  riskScoreLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    flex: 1,
    marginRight: 12,
  },
  riskScoreValue: {
    fontSize: 16,
    fontWeight: 'bold',
    flexShrink: 0,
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
  /* Edit Modal */
  modalContainer: { flex: 1, backgroundColor: COLORS.background },
  modalHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 16, backgroundColor: COLORS.white,
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
  },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.text },
  modalBody: { flex: 1, padding: 20 },
  editSectionLabel: {
    fontSize: 12, fontWeight: '700', color: COLORS.gray,
    textTransform: 'uppercase', letterSpacing: 0.8, marginTop: 16, marginBottom: 10,
  },
  inputGroup: { marginBottom: 12 },
  inputLabel: { fontSize: 12, color: COLORS.gray, fontWeight: '600', marginBottom: 6 },
  textInput: {
    backgroundColor: COLORS.white, borderWidth: 1, borderColor: '#E0D8F0',
    borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12,
    fontSize: 15, color: COLORS.text,
  },
  textInputMultiline: { height: 80, textAlignVertical: 'top' },
  saveButton: {
    backgroundColor: COLORS.primary, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', paddingVertical: 16, borderRadius: 14, marginTop: 20,
  },
  saveButtonText: { color: COLORS.white, fontSize: 16, fontWeight: 'bold' },
  cancelButton: { alignItems: 'center', paddingVertical: 14 },
  cancelButtonText: { color: COLORS.gray, fontSize: 15, fontWeight: '600' },
  inputRow: { flexDirection: 'row' },
  toggleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, paddingHorizontal: 2 },
  riskSelector: { flexDirection: 'row', gap: 10 },
  riskOption: { flex: 1, paddingVertical: 10, borderRadius: 10, borderWidth: 1.5, borderColor: '#E0D8F0', alignItems: 'center' },
  riskOptionActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  riskOptionText: { fontSize: 13, fontWeight: '600', color: COLORS.gray },
  riskOptionTextActive: { color: COLORS.white },
});
