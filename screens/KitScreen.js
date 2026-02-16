import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  TextInput,
  Modal,
  Platform,
  StatusBar
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, currentKit, samplingSteps } from '../data/mockData';

export default function KitScreen() {
  const [showScanner, setShowScanner] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [kitCode, setKitCode] = useState('');

  const isKitRegistered = currentKit.status !== 'not_registered';

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      
      {/* Custom Header */}
      <View style={styles.customHeader}>
        <View>
          <Text style={styles.headerTitle}>My Kit</Text>
          <Text style={styles.headerSubtitle}>Collection & Registration</Text>
        </View>
        {isKitRegistered && (
          <View style={styles.headerBadge}>
            <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
            <Text style={styles.headerBadgeText}>Active</Text>
          </View>
        )}
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Registration Section */}
        {!isKitRegistered ? (
          <View style={styles.section}>
            <View style={styles.registrationCard}>
              <View style={styles.iconCircle}>
                <Ionicons name="cube-outline" size={48} color={COLORS.primary} />
              </View>
              <Text style={styles.registrationTitle}>Register Your Kit</Text>
              <Text style={styles.registrationText}>
                Scan the QR code on your kit package or enter the code manually to get started
              </Text>

              <TouchableOpacity 
                style={styles.scanButton}
                onPress={() => setShowScanner(true)}
              >
                <Ionicons name="qr-code-outline" size={24} color={COLORS.white} />
                <Text style={styles.scanButtonText}>Scan QR Code</Text>
              </TouchableOpacity>

              <Text style={styles.orText}>OR</Text>

              <TextInput
                style={styles.codeInput}
                placeholder="Enter kit code (e.g., KIT-2026-001234)"
                value={kitCode}
                onChangeText={setKitCode}
                autoCapitalize="characters"
              />

              <TouchableOpacity style={styles.registerButton}>
                <Text style={styles.registerButtonText}>Register Kit</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={styles.section}>
            <View style={styles.registeredCard}>
              <View style={styles.registeredHeader}>
                <Ionicons name="checkmark-circle" size={56} color={COLORS.success} />
                <Text style={styles.registeredTitle}>Kit Registered!</Text>
                <Text style={styles.registeredSubtitle}>Your kit is ready to use</Text>
              </View>
              <View style={styles.kitDetailsBox}>
                <View style={styles.detailRow}>
                  <Text style={styles.kitDetailLabel}>Kit ID</Text>
                  <Text style={styles.kitDetailValue}>{currentKit.id}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.kitDetailLabel}>Type</Text>
                  <Text style={styles.kitDetailValue}>{currentKit.type}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.kitDetailLabel}>Registered</Text>
                  <Text style={styles.kitDetailValue}>
                    {new Date(currentKit.registeredDate).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* Sampling Guide */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How to Collect Your Sample</Text>
          
          <TouchableOpacity 
            style={styles.videoCard}
            onPress={() => setShowGuide(true)}
          >
            <View style={styles.videoThumbnail}>
              <Ionicons name="play-circle" size={72} color={COLORS.white} />
              <View style={styles.videoDurationBadge}>
                <Text style={styles.videoDurationText}>5:00</Text>
              </View>
            </View>
            <View style={styles.videoInfo}>
              <Text style={styles.videoTitle}>📹 Watch Step-by-Step Guide</Text>
              <Text style={styles.videoDescription}>
                Complete video tutorial showing the entire collection process
              </Text>
              <View style={styles.videoMeta}>
                <Ionicons name="eye-outline" size={14} color={COLORS.gray} />
                <Text style={styles.videoViews}>2.3K views</Text>
              </View>
            </View>
          </TouchableOpacity>

          <View style={styles.stepsContainer}>
            <Text style={styles.stepsHeader}>Collection Steps</Text>
            {samplingSteps.map((step) => (
              <View key={step.step} style={styles.stepCard}>
                <View style={styles.stepNumberCircle}>
                  <Text style={styles.stepNumberText}>{step.step}</Text>
                </View>
                <View style={styles.stepContent}>
                  <View style={styles.stepHeader}>
                    <Text style={styles.stepIcon}>{step.icon}</Text>
                    <Text style={styles.stepTitle}>{step.title}</Text>
                    <Text style={styles.stepDuration}>{step.duration}</Text>
                  </View>
                  <Text style={styles.stepDescription}>{step.description}</Text>
                  {step.tips && (
                    <View style={styles.tipsContainer}>
                      {step.tips.map((tip, index) => (
                        <Text key={index} style={styles.tipText}>💡 {tip}</Text>
                      ))}
                    </View>
                  )}
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Reassurance Box */}
        <View style={styles.section}>
          <View style={styles.reassuranceCard}>
            <View style={styles.reassuranceIcon}>
              <Ionicons name="heart" size={32} color={COLORS.white} />
            </View>
            <View style={styles.reassuranceContent}>
              <Text style={styles.reassuranceTitle}>You've Got This! 💪</Text>
              <Text style={styles.reassuranceText}>
                The process is simple and painless. Thousands of women complete this successfully every day. If you have questions, our support team is here 24/7.
              </Text>
            </View>
          </View>
        </View>

        {/* Mark as Collected Button */}
        {isKitRegistered && currentKit.status === 'registered' && (
          <View style={styles.section}>
            <TouchableOpacity style={styles.collectedButton}>
              <Ionicons name="checkmark-circle-outline" size={24} color={COLORS.white} />
              <Text style={styles.collectedButtonText}>Mark Sample as Collected</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* FAQ Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Common Questions</Text>
          <View style={styles.faqContainer}>
            <FAQItem 
              question="Does sample collection hurt?"
              answer="Not at all! The pad is gentle and comfortable. You won't feel any discomfort during the collection process."
            />
            <FAQItem 
              question="What if I make a mistake?"
              answer="Don't worry! Contact our support team and we'll send you a replacement kit at no cost. Mistakes happen!"
            />
            <FAQItem 
              question="How do I ship the sample?"
              answer="Use the prepaid shipping label included in your kit. Just drop it in any USPS mailbox—no trip to the post office needed!"
            />
          </View>
        </View>

        {/* Bottom Padding for tab bar */}
        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Scanner Modal */}
      <Modal visible={showScanner} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Scan QR Code</Text>
            <TouchableOpacity onPress={() => setShowScanner(false)}>
              <Ionicons name="close" size={28} color={COLORS.text} />
            </TouchableOpacity>
          </View>
          <View style={styles.scannerPlaceholder}>
            <View style={styles.scanFrame}>
              <Ionicons name="qr-code" size={120} color={COLORS.gray} />
            </View>
            <Text style={styles.scannerText}>Camera scanner would appear here</Text>
            <Text style={styles.scannerSubtext}>Point camera at QR code on kit package</Text>
          </View>
        </View>
      </Modal>

      {/* Guide Modal */}
      <Modal visible={showGuide} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Sampling Guide</Text>
            <TouchableOpacity onPress={() => setShowGuide(false)}>
              <Ionicons name="close" size={28} color={COLORS.text} />
            </TouchableOpacity>
          </View>
          <View style={styles.videoPlaceholder}>
            <View style={styles.playButton}>
              <Ionicons name="play-circle" size={120} color={COLORS.primary} />
            </View>
            <Text style={styles.videoPlaceholderText}>Video player would appear here</Text>
            <Text style={styles.videoPlaceholderSubtext}>Step-by-step collection tutorial</Text>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const FAQItem = ({ question, answer }) => (
  <View style={styles.faqItem}>
    <View style={styles.faqQuestion}>
      <Ionicons name="help-circle" size={20} color={COLORS.primary} />
      <Text style={styles.faqQuestionText}>{question}</Text>
    </View>
    <Text style={styles.faqAnswer}>{answer}</Text>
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
  headerSubtitle: {
    fontSize: 13,
    color: COLORS.gray,
    marginTop: 2,
  },
  headerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  headerBadgeText: {
    fontSize: 12,
    color: COLORS.success,
    fontWeight: '600',
    marginLeft: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 16,
  },
  registrationCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#F0E7FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  registrationTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
  },
  registrationText: {
    fontSize: 14,
    color: COLORS.gray,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  scanButton: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 16,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  scanButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  orText: {
    fontSize: 14,
    color: COLORS.gray,
    marginVertical: 20,
  },
  codeInput: {
    width: '100%',
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    marginBottom: 16,
    backgroundColor: COLORS.white,
  },
  registerButton: {
    backgroundColor: COLORS.secondary,
    width: '100%',
    padding: 14,
    borderRadius: 16,
    alignItems: 'center',
  },
  registerButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  registeredCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  registeredHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  registeredTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 12,
  },
  registeredSubtitle: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 4,
  },
  kitDetailsBox: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  kitDetailLabel: {
    fontSize: 13,
    color: COLORS.gray,
    fontWeight: '600',
  },
  kitDetailValue: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '600',
  },
  videoCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  videoThumbnail: {
    backgroundColor: COLORS.primary,
    height: 180,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  videoDurationBadge: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  videoDurationText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '600',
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
  videoDescription: {
    fontSize: 13,
    color: COLORS.gray,
    lineHeight: 18,
    marginBottom: 8,
  },
  videoMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  videoViews: {
    fontSize: 12,
    color: COLORS.gray,
    marginLeft: 4,
  },
  stepsContainer: {
    marginTop: 8,
  },
  stepsHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 12,
  },
  stepCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  stepNumberCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  stepNumberText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  stepContent: {
    flex: 1,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  stepIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  stepTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
    flex: 1,
  },
  stepDuration: {
    fontSize: 11,
    color: COLORS.gray,
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  stepDescription: {
    fontSize: 13,
    color: COLORS.gray,
    lineHeight: 18,
  },
  tipsContainer: {
    marginTop: 8,
    paddingLeft: 8,
  },
  tipText: {
    fontSize: 12,
    color: COLORS.text,
    lineHeight: 18,
    opacity: 0.8,
  },
  reassuranceCard: {
    flexDirection: 'row',
    backgroundColor: '#FFE5EC',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  reassuranceIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  reassuranceContent: {
    flex: 1,
  },
  reassuranceTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
  },
  reassuranceText: {
    fontSize: 13,
    color: COLORS.text,
    lineHeight: 20,
  },
  collectedButton: {
    backgroundColor: COLORS.success,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 16,
    shadowColor: COLORS.success,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  collectedButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  faqContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  faqItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  faqQuestion: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  faqQuestionText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
    marginLeft: 8,
    flex: 1,
  },
  faqAnswer: {
    fontSize: 13,
    color: COLORS.gray,
    lineHeight: 18,
    marginLeft: 28,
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
    paddingTop: Platform.OS === 'ios' ? 60 : 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  scannerPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    backgroundColor: '#F8F9FA',
  },
  scanFrame: {
    width: 250,
    height: 250,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: COLORS.primary,
    borderStyle: 'dashed',
  },
  scannerText: {
    fontSize: 16,
    color: COLORS.text,
    marginTop: 24,
    textAlign: 'center',
  },
  scannerSubtext: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 8,
    textAlign: 'center',
  },
  videoPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    backgroundColor: '#F0F0F0',
  },
  playButton: {
    marginBottom: 24,
  },
  videoPlaceholderText: {
    fontSize: 16,
    color: COLORS.text,
    textAlign: 'center',
  },
  videoPlaceholderSubtext: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 8,
    textAlign: 'center',
  },
  bottomPadding: {
    height: 40,
  },
});
