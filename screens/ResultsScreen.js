import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, testHistory, currentKit } from '../data/mockData';

export default function ResultsScreen() {
  const hasResults = testHistory.length > 0;

  return (
    <ScrollView style={styles.container}>
      {/* Current Test Status */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Current Test</Text>
        <View style={styles.currentTestCard}>
          <View style={styles.processingHeader}>
            <Ionicons name="flask" size={32} color={COLORS.primary} />
            <View style={styles.processingInfo}>
              <Text style={styles.processingTitle}>Test in Progress</Text>
              <Text style={styles.processingSubtitle}>{currentKit.type}</Text>
            </View>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '75%' }]} />
          </View>
          <View style={styles.statusRow}>
            <Ionicons name="time-outline" size={18} color={COLORS.gray} />
            <Text style={styles.statusText}>
              Results expected by {new Date(currentKit.estimatedResultsDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
            </Text>
          </View>
          <TouchableOpacity style={styles.notifyButton}>
            <Ionicons name="notifications-outline" size={20} color={COLORS.primary} />
            <Text style={styles.notifyButtonText}>Notify me when ready</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Test History */}
      {hasResults && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Test History</Text>
          {testHistory.map((test) => (
            <View key={test.id} style={styles.resultCard}>
              <View style={styles.resultHeader}>
                <View style={styles.resultHeaderLeft}>
                  <View style={[
                    styles.resultBadge,
                    test.result === 'Normal' && styles.resultBadgeNormal,
                    test.result === 'Needs Follow-up' && styles.resultBadgeWarning,
                  ]}>
                    <Ionicons 
                      name={test.result === 'Normal' ? 'checkmark-circle' : 'alert-circle'} 
                      size={20} 
                      color={COLORS.white} 
                    />
                    <Text style={styles.resultBadgeText}>{test.result}</Text>
                  </View>
                  <Text style={styles.resultDate}>
                    {new Date(test.date).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </Text>
                </View>
              </View>
              
              <Text style={styles.resultType}>{test.type}</Text>
              
              <View style={styles.resultNotes}>
                <Ionicons name="document-text-outline" size={18} color={COLORS.gray} />
                <Text style={styles.resultNotesText}>{test.notes}</Text>
              </View>

              <View style={styles.resultActions}>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="download-outline" size={18} color={COLORS.primary} />
                  <Text style={styles.actionButtonText}>Download PDF</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="share-outline" size={18} color={COLORS.primary} />
                  <Text style={styles.actionButtonText}>Share</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Understanding Results */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Understanding Your Results</Text>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="checkmark-circle" size={24} color={COLORS.success} />
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Normal Results</Text>
              <Text style={styles.infoText}>
                No concerning biomarkers detected. Continue regular screening as recommended.
              </Text>
            </View>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoRow}>
            <Ionicons name="alert-circle" size={24} color={COLORS.warning} />
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Needs Follow-up</Text>
              <Text style={styles.infoText}>
                Some markers require additional testing. We'll help you schedule a consultation with a specialist.
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* What to Do Next */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>What to Do Next</Text>
        <View style={styles.nextStepsCard}>
          <View style={styles.nextStep}>
            <View style={styles.stepIconCircle}>
              <Text style={styles.stepNumber}>1</Text>
            </View>
            <Text style={styles.stepText}>Review your results carefully</Text>
          </View>
          <View style={styles.nextStep}>
            <View style={styles.stepIconCircle}>
              <Text style={styles.stepNumber}>2</Text>
            </View>
            <Text style={styles.stepText}>Download and save your report</Text>
          </View>
          <View style={styles.nextStep}>
            <View style={styles.stepIconCircle}>
              <Text style={styles.stepNumber}>3</Text>
            </View>
            <Text style={styles.stepText}>Share with your healthcare provider if needed</Text>
          </View>
          <View style={styles.nextStep}>
            <View style={styles.stepIconCircle}>
              <Text style={styles.stepNumber}>4</Text>
            </View>
            <Text style={styles.stepText}>Schedule your next screening</Text>
          </View>
        </View>
      </View>

      {/* Support Section */}
      <View style={styles.section}>
        <View style={styles.supportCard}>
          <Ionicons name="chatbubbles" size={32} color={COLORS.primary} />
          <Text style={styles.supportTitle}>Have Questions?</Text>
          <Text style={styles.supportText}>
            Our health navigators are here to help you understand your results and next steps.
          </Text>
          <TouchableOpacity style={styles.supportButton}>
            <Ionicons name="call-outline" size={20} color={COLORS.white} />
            <Text style={styles.supportButtonText}>Talk to a Navigator</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Privacy Notice */}
      <View style={styles.section}>
        <View style={styles.privacyCard}>
          <Ionicons name="lock-closed" size={20} color={COLORS.primary} />
          <Text style={styles.privacyText}>
            Your results are private and encrypted. Only you can access them unless you choose to share.
          </Text>
        </View>
      </View>

      <View style={styles.bottomPadding} />
    </ScrollView>
  );
}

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
  currentTestCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  processingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  processingInfo: {
    marginLeft: 12,
    flex: 1,
  },
  processingTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  processingSubtitle: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 2,
  },
  progressBar: {
    height: 8,
    backgroundColor: COLORS.lightGray,
    borderRadius: 4,
    marginBottom: 12,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 4,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusText: {
    fontSize: 14,
    color: COLORS.gray,
    marginLeft: 8,
  },
  notifyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.lightGray,
    padding: 12,
    borderRadius: 8,
  },
  notifyButtonText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
    marginLeft: 8,
  },
  resultCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  resultHeaderLeft: {
    flex: 1,
  },
  resultBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 8,
  },
  resultBadgeNormal: {
    backgroundColor: COLORS.success,
  },
  resultBadgeWarning: {
    backgroundColor: COLORS.warning,
  },
  resultBadgeText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 6,
  },
  resultDate: {
    fontSize: 14,
    color: COLORS.gray,
  },
  resultType: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12,
  },
  resultNotes: {
    flexDirection: 'row',
    backgroundColor: COLORS.lightGray,
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  resultNotesText: {
    fontSize: 13,
    color: COLORS.text,
    lineHeight: 18,
    marginLeft: 8,
    flex: 1,
  },
  resultActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 8,
  },
  actionButtonText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
    marginLeft: 6,
  },
  infoCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  infoContent: {
    marginLeft: 12,
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 6,
  },
  infoText: {
    fontSize: 14,
    color: COLORS.gray,
    lineHeight: 20,
  },
  infoDivider: {
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginVertical: 16,
  },
  nextStepsCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  nextStep: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  stepIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  stepNumber: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  stepText: {
    fontSize: 14,
    color: COLORS.text,
    flex: 1,
    lineHeight: 20,
  },
  supportCard: {
    backgroundColor: COLORS.lightGray,
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
  },
  supportTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 12,
  },
  supportText: {
    fontSize: 14,
    color: COLORS.gray,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  supportButton: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 16,
  },
  supportButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  privacyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F4FF',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#B3D9FF',
  },
  privacyText: {
    fontSize: 12,
    color: COLORS.text,
    marginLeft: 12,
    flex: 1,
    lineHeight: 16,
  },
  bottomPadding: {
    height: 32,
  },
});
