import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { COLORS, currentKit, samplingSteps, userProfile } from '../data/mockData';

export default function KitScreen() {
  const [showScanner, setShowScanner] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [kitCode, setKitCode] = useState('');

  const isKitRegistered = currentKit.status !== 'not_registered';

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Register Kit via QR Code - always visible */}
      <View style={styles.section}>
        <View style={styles.qrRegisterCard}>
          <View style={styles.qrRegisterLeft}>
            <View style={styles.qrIconCircle}>
              <Ionicons name="qr-code-outline" size={26} color={COLORS.white} />
            </View>
            <View style={styles.qrRegisterInfo}>
              <Text style={styles.qrRegisterTitle}>
                {isKitRegistered ? 'Register a New Kit' : 'Scan to Register'}
              </Text>
              <Text style={styles.qrRegisterSubtitle}>
                {isKitRegistered ? 'Replace or add another kit' : 'Point camera at QR code on kit'}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.qrRegisterButton}
            onPress={() => setShowScanner(true)}
          >
            <Text style={styles.qrRegisterButtonText}>Scan QR</Text>
            <Ionicons name="chevron-forward" size={16} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Kit Card - All info in one card like Profile */}
      <View style={styles.section}>
        <View style={styles.kitCard}>
          {/* Header with icon and title */}
          <View style={styles.kitHeader}>
            <View style={styles.kitCircle}>
              <Ionicons name="cube" size={32} color={COLORS.white} />
            </View>
            <View style={styles.kitHeaderInfo}>
              <Text style={styles.kitTitle}>
                {isKitRegistered ? `${userProfile.name.split(' ')[0]}'s Kit` : 'Register Your Kit'}
              </Text>
              <Text style={styles.kitSubtitle}>
                {isKitRegistered ? currentKit.id : 'Scan QR or enter code'}
              </Text>
            </View>
            {isKitRegistered && (
              <View style={styles.activeBadge}>
                <Ionicons name="checkmark-circle" size={18} color={COLORS.success} />
                <Text style={styles.activeBadgeText}>Active</Text>
              </View>
            )}
          </View>

          {/* Details rows - Only if registered */}
          {isKitRegistered && (
            <>
              <View style={styles.divider} />
              <View style={styles.detailRow}>
                <Ionicons name="flask-outline" size={20} color={COLORS.primary} />
                <View style={styles.detailContent}>
                  <Text style={styles.detailLabel}>Type</Text>
                  <Text style={styles.detailValue}>{currentKit.type}</Text>
                </View>
              </View>
              <View style={styles.detailRow}>
                <Ionicons name="calendar-outline" size={20} color={COLORS.primary} />
                <View style={styles.detailContent}>
                  <Text style={styles.detailLabel}>Registered</Text>
                  <Text style={styles.detailValue}>
                    {new Date(currentKit.registeredDate).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </Text>
                </View>
              </View>
              <View style={styles.detailRow}>
                <Ionicons name="information-circle-outline" size={20} color={COLORS.primary} />
                <View style={styles.detailContent}>
                  <Text style={styles.detailLabel}>Status</Text>
                  <Text style={styles.detailValue}>
                    {currentKit.status.charAt(0).toUpperCase() + currentKit.status.slice(1)}
                  </Text>
                </View>
              </View>
            </>
          )}
        </View>
      </View>

      {/* Registration Card - Only if not registered */}
      {!isKitRegistered && (
        <View style={styles.section}>
          <View style={styles.registrationCard}>
            <View style={styles.iconCircle}>
              <Ionicons name="qr-code" size={48} color={COLORS.primary} />
            </View>
            <Text style={styles.cardTitle}>Ready to Register?</Text>
            <Text style={styles.cardText}>
              Scan the QR code on your kit or enter the code manually
            </Text>

            <TouchableOpacity 
              style={styles.primaryButton}
              onPress={() => setShowScanner(true)}
            >
              <Ionicons name="qr-code-outline" size={20} color={COLORS.white} />
              <Text style={styles.primaryButtonText}>Scan QR Code</Text>
            </TouchableOpacity>

            <Text style={styles.orText}>OR</Text>

            <TextInput
              style={styles.codeInput}
              placeholder="Enter kit code"
              value={kitCode}
              onChangeText={setKitCode}
              autoCapitalize="characters"
            />

            <TouchableOpacity style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>Register Kit</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* How to Collect */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>How to Collect Sample</Text>
        
        <TouchableOpacity 
          style={styles.videoCard}
          onPress={() => setShowGuide(true)}
        >
          <View style={styles.videoThumbnail}>
            <Ionicons name="play-circle" size={64} color={COLORS.white} />
          </View>
          <View style={styles.videoInfo}>
            <Text style={styles.videoTitle}>📹 Watch Video Guide</Text>
            <Text style={styles.videoMeta}>5 min tutorial • 5.2K views</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.stepsContainer}>
          {samplingSteps.map((step) => (
            <View key={step.step} style={styles.stepCard}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{step.step}</Text>
              </View>
              <View style={styles.stepContent}>
                <View style={styles.stepHeader}>
                  <Text style={styles.stepIcon}>{step.icon}</Text>
                  <Text style={styles.stepTitle}>{step.title}</Text>
                </View>
                <Text style={styles.stepDescription}>{step.description}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Reassurance */}
      <View style={styles.section}>
        <View style={styles.reassuranceCard}>
          <View style={styles.reassuranceIcon}>
            <Ionicons name="heart" size={28} color={COLORS.white} />
          </View>
          <View style={styles.reassuranceContent}>
            <Text style={styles.reassuranceTitle}>You&apos;ve Got This! 💪</Text>
            <Text style={styles.reassuranceText}>
              Simple and painless. Thousands complete this successfully every day.
            </Text>
          </View>
        </View>
      </View>

      {/* Mark Collected Button */}
      {isKitRegistered && currentKit.status === 'registered' && (
        <View style={styles.section}>
          <TouchableOpacity style={styles.collectedButton}>
            <Ionicons name="checkmark-circle-outline" size={20} color={COLORS.white} />
            <Text style={styles.collectedButtonText}>Mark as Collected</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.bottomPadding} />

      {/* Modals */}
      <Modal visible={showScanner} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Scan QR Code</Text>
            <TouchableOpacity onPress={() => setShowScanner(false)}>
              <Ionicons name="close" size={28} color={COLORS.text} />
            </TouchableOpacity>
          </View>
          <View style={styles.modalContent}>
            <Ionicons name="qr-code" size={120} color={COLORS.gray} />
            <Text style={styles.modalText}>Camera scanner would appear here</Text>
          </View>
        </View>
      </Modal>

      <Modal visible={showGuide} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Video Guide</Text>
            <TouchableOpacity onPress={() => setShowGuide(false)}>
              <Ionicons name="close" size={28} color={COLORS.text} />
            </TouchableOpacity>
          </View>
          <View style={styles.modalContent}>
            <Ionicons name="play-circle" size={120} color={COLORS.primary} />
            <Text style={styles.modalText}>Video player would appear here</Text>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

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
  kitCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  kitHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  kitCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  kitHeaderInfo: {
    flex: 1,
  },
  kitTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  kitSubtitle: {
    fontSize: 13,
    color: COLORS.gray,
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginVertical: 16,
  },
  detailsCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F7FAFC',
  },
  detailContent: {
    marginLeft: 12,
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    color: COLORS.gray,
    marginBottom: 4,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  detailValue: {
    fontSize: 15,
    color: COLORS.text,
    fontWeight: '500',
  },
  activeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  activeBadgeText: {
    fontSize: 12,
    color: COLORS.success,
    fontWeight: '600',
    marginLeft: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 12,
  },
  registrationCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F0E8F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    color: COLORS.gray,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  primaryButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  orText: {
    fontSize: 14,
    color: COLORS.gray,
    marginBottom: 16,
  },
  codeInput: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    padding: 12,
    fontSize: 15,
    marginBottom: 12,
  },
  secondaryButton: {
    backgroundColor: COLORS.secondary,
    width: '100%',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: 'bold',
  },
  videoCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  videoThumbnail: {
    height: 140,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoInfo: {
    padding: 16,
  },
  videoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 6,
  },
  videoMeta: {
    fontSize: 12,
    color: COLORS.gray,
  },
  stepsContainer: {
    marginTop: 8,
  },
  stepCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  stepNumberText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: 'bold',
  },
  stepContent: {
    flex: 1,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  stepIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  stepTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  stepDescription: {
    fontSize: 13,
    color: COLORS.gray,
    lineHeight: 18,
  },
  reassuranceCard: {
    flexDirection: 'row',
    backgroundColor: '#FFE5EC',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  reassuranceIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  reassuranceContent: {
    flex: 1,
  },
  reassuranceTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 6,
  },
  reassuranceText: {
    fontSize: 13,
    color: COLORS.text,
    lineHeight: 18,
  },
  collectedButton: {
    backgroundColor: COLORS.success,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 12,
  },
  collectedButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  modalContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  modalText: {
    fontSize: 16,
    color: COLORS.gray,
    marginTop: 20,
    textAlign: 'center',
  },
  bottomPadding: {
    height: 40,
  },
  qrRegisterCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  qrRegisterLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  qrIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  qrRegisterInfo: {
    flex: 1,
  },
  qrRegisterTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 2,
  },
  qrRegisterSubtitle: {
    fontSize: 12,
    color: COLORS.gray,
  },
  qrRegisterButton: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    marginLeft: 10,
  },
  qrRegisterButtonText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: 'bold',
    marginRight: 4,
  },
});
