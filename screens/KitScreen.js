import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  TextInput,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, currentKit, samplingSteps } from '../data/mockData';

export default function KitScreen() {
  const [showScanner, setShowScanner] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [kitCode, setKitCode] = useState('');

  const isKitRegistered = currentKit.status !== 'not_registered';

  return (
    <ScrollView style={styles.container}>
      {/* Registration Section */}
      {!isKitRegistered ? (
        <View style={styles.section}>
          <View style={styles.registrationCard}>
            <Ionicons name="cube-outline" size={64} color={COLORS.primary} />
            <Text style={styles.registrationTitle}>Register Your Kit</Text>
            <Text style={styles.registrationText}>
              Scan the QR code on your kit package or enter the code manually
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
              <Ionicons name="checkmark-circle" size={48} color={COLORS.success} />
              <Text style={styles.registeredTitle}>Kit Registered!</Text>
            </View>
            <View style={styles.kitDetailsBox}>
              <Text style={styles.kitDetailLabel}>Kit ID</Text>
              <Text style={styles.kitDetailValue}>{currentKit.id}</Text>
              <Text style={styles.kitDetailLabel} style={{ marginTop: 12 }}>Type</Text>
              <Text style={styles.kitDetailValue}>{currentKit.type}</Text>
              <Text style={styles.kitDetailLabel} style={{ marginTop: 12 }}>Registered</Text>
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
      )}

      {/* Sampling Guide */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>How to Collect Your Sample</Text>
        
        <TouchableOpacity 
          style={styles.videoCard}
          onPress={() => setShowGuide(true)}
        >
          <View style={styles.videoThumbnail}>
            <Ionicons name="play-circle" size={64} color={COLORS.white} />
          </View>
          <View style={styles.videoInfo}>
            <Text style={styles.videoTitle}>Watch Step-by-Step Guide</Text>
            <Text style={styles.videoDuration}>5 min video tutorial</Text>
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

      {/* Reassurance Box */}
      <View style={styles.section}>
        <View style={styles.reassuranceCard}>
          <Ionicons name="heart" size={28} color={COLORS.accent} />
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
            answer="Not at all! The pad is gentle and comfortable. You won't feel any discomfort."
          />
          <FAQItem 
            question="What if I make a mistake?"
            answer="Don't worry! Contact support and we'll send you a replacement kit at no cost."
          />
          <FAQItem 
            question="How do I ship the sample?"
            answer="Use the prepaid shipping label included in your kit. Just drop it in any mailbox!"
          />
        </View>
      </View>

      <View style={styles.bottomPadding} />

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
            <Ionicons name="qr-code" size={120} color={COLORS.gray} />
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
            <Ionicons name="play-circle" size={120} color={COLORS.primary} />
            <Text style={styles.videoPlaceholderText}>Video player would appear here</Text>
            <Text style={styles.videoPlaceholderSubtext}>Step-by-step collection tutorial</Text>
          </View>
        </View>
      </Modal>
    </ScrollView>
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
  registrationCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  registrationTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 16,
  },
  registrationText: {
    fontSize: 14,
    color: COLORS.gray,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  scanButton: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 24,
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
    marginVertical: 16,
  },
  codeInput: {
    width: '100%',
    borderWidth: 2,
    borderColor: COLORS.lightGray,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  registerButton: {
    backgroundColor: COLORS.secondary,
    width: '100%',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  registerButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  registeredCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  registeredHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  registeredTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 12,
  },
  kitDetailsBox: {
    backgroundColor: COLORS.lightGray,
    borderRadius: 8,
    padding: 16,
  },
  kitDetailLabel: {
    fontSize: 12,
    color: COLORS.gray,
    fontWeight: '600',
    marginBottom: 4,
  },
  kitDetailValue: {
    fontSize: 16,
    color: COLORS.text,
    fontWeight: '500',
  },
  videoCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  videoThumbnail: {
    backgroundColor: COLORS.primary,
    height: 160,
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
  },
  videoDuration: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 4,
  },
  stepsContainer: {
    marginTop: 8,
  },
  stepCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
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
    fontSize: 16,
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
    fontSize: 20,
    marginRight: 8,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  stepDescription: {
    fontSize: 14,
    color: COLORS.gray,
    lineHeight: 20,
  },
  reassuranceCard: {
    flexDirection: 'row',
    backgroundColor: '#FFE5EC',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  reassuranceContent: {
    flex: 1,
    marginLeft: 12,
  },
  reassuranceTitle: {
    fontSize: 16,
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
    padding: 16,
    borderRadius: 12,
  },
  collectedButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  faqContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  faqItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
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
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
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
  },
  scannerText: {
    fontSize: 16,
    color: COLORS.text,
    marginTop: 20,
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
    backgroundColor: COLORS.lightGray,
  },
  videoPlaceholderText: {
    fontSize: 16,
    color: COLORS.text,
    marginTop: 20,
    textAlign: 'center',
  },
  videoPlaceholderSubtext: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 8,
    textAlign: 'center',
  },
  bottomPadding: {
    height: 32,
  },
});
