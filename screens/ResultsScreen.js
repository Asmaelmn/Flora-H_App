import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
    Alert,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { COLORS, currentKit, testHistory } from '../data/mockData';

export default function ResultsScreen() {
  const [expandedResult, setExpandedResult] = useState(null);
  const [showNavigatorModal, setShowNavigatorModal] = useState(false);
  const hasResults = testHistory.length > 0;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{paddingBottom: 100}}>
      {/* Current Test Status */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Current Test</Text>
        <View style={styles.currentTestCard}>
          <View style={styles.processingHeader}>
            <View style={styles.iconContainer}>
              <Ionicons name="flask" size={32} color={COLORS.primary} />
            </View>
            <View style={styles.processingInfo}>
              <Text style={styles.processingTitle}>Lab Processing</Text>
              <Text style={styles.processingSubtitle}>{currentKit.type}</Text>
            </View>
          </View>
          
          <View style={styles.progressSection}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '75%' }]} />
            </View>
            <Text style={styles.progressLabel}>75% Complete</Text>
          </View>

          <View style={styles.statusRow}>
            <Ionicons name="time-outline" size={18} color={COLORS.gray} />
            <Text style={styles.statusText}>
              Results expected by {new Date(currentKit.estimatedResultsDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric'
              })}
            </Text>
          </View>
          
          <TouchableOpacity style={styles.notifyButton}>
            <Ionicons name="notifications-outline" size={20} color={COLORS.primary} />
            <Text style={styles.notifyButtonText}>Notify me when ready</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Test History with Detailed Results */}
      {hasResults && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Test History</Text>
            <TouchableOpacity>
              <Text style={styles.exportText}>Export All</Text>
            </TouchableOpacity>
          </View>
          
          {testHistory.map((test) => (
            <View key={test.id} style={styles.resultCard}>
              {/* Result Header */}
              <TouchableOpacity 
                style={styles.resultHeader}
                onPress={() => setExpandedResult(expandedResult === test.id ? null : test.id)}
              >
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
                <Ionicons 
                  name={expandedResult === test.id ? 'chevron-up' : 'chevron-down'} 
                  size={24} 
                  color={COLORS.gray} 
                />
              </TouchableOpacity>
              
              <Text style={styles.resultType}>{test.type}</Text>
              
              <View style={styles.resultSummary}>
                <Ionicons name="document-text-outline" size={18} color={COLORS.gray} />
                <Text style={styles.resultSummaryText}>{test.summary}</Text>
              </View>

              {/* Expanded Detailed Results */}
              {expandedResult === test.id && test.detailedResults && (
                <View style={styles.detailedResults}>
                  <Text style={styles.detailedTitle}>🧬 Detailed HPV DNA Results</Text>

                  {/* hrHPV DNA Panel */}
                  {test.detailedResults.hpvDNA && (
                    <View style={styles.biomarkerSection}>
                      <Text style={styles.biomarkerCategory}>High-Risk HPV DNA Panel (14 types)</Text>

                      <BiomarkerRow
                        label="Overall hrHPV Status"
                        value={test.detailedResults.hpvDNA.hrhpv.value}
                        normal={test.detailedResults.hpvDNA.hrhpv.normal}
                        isNormal={test.detailedResults.hpvDNA.hrhpv.value === 'Not Detected'}
                      />
                      <BiomarkerRow
                        label="HPV 16 (highest oncogenic risk)"
                        value={test.detailedResults.hpvDNA.hpv16.value}
                        normal={test.detailedResults.hpvDNA.hpv16.normal}
                        isNormal={test.detailedResults.hpvDNA.hpv16.value === 'Not Detected'}
                      />
                      <BiomarkerRow
                        label="HPV 18 (second highest risk)"
                        value={test.detailedResults.hpvDNA.hpv18.value}
                        normal={test.detailedResults.hpvDNA.hpv18.normal}
                        isNormal={test.detailedResults.hpvDNA.hpv18.value === 'Not Detected'}
                      />
                      <BiomarkerRow
                        label="Other hrHPV (types 31, 33, 35, 39, 45, 51, 52, 56, 58, 59, 66, 68)"
                        value={test.detailedResults.hpvDNA.otherHrHpv.value}
                        normal={test.detailedResults.hpvDNA.otherHrHpv.normal}
                        isNormal={test.detailedResults.hpvDNA.otherHrHpv.value === 'Not Detected'}
                      />
                      <BiomarkerRow
                        label="Sample Quality"
                        value={test.detailedResults.hpvDNA.sampleQuality.value}
                        normal={test.detailedResults.hpvDNA.sampleQuality.normal}
                        isNormal={test.detailedResults.hpvDNA.sampleQuality.value === 'Adequate'}
                      />

                      <RiskScore score={test.detailedResults.hpvDNA.riskScore} />

                      {test.detailedResults.hpvDNA.followUp && (
                        <View style={styles.followUpBox}>
                          <Ionicons name="information-circle" size={16} color={COLORS.primary} />
                          <Text style={styles.followUpText}>{test.detailedResults.hpvDNA.followUp}</Text>
                        </View>
                      )}
                    </View>
                  )}
                </View>
              )}

              {/* Action Buttons */}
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

      {/* Understanding Results Guide */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Understanding Your Results</Text>
        <View style={styles.guideCard}>
          <View style={styles.guideItem}>
            <View style={styles.guideIcon}>
              <Ionicons name="checkmark-circle" size={28} color={COLORS.success} />
            </View>
            <View style={styles.guideContent}>
              <Text style={styles.guideTitle}>hrHPV Not Detected</Text>
              <Text style={styles.guideText}>
                No high-risk HPV DNA found in your menstrual blood sample. Continue annual screening as recommended.
              </Text>
            </View>
          </View>

          <View style={styles.guideDivider} />

          <View style={styles.guideItem}>
            <View style={styles.guideIcon}>
              <Ionicons name="alert-circle" size={28} color={COLORS.warning} />
            </View>
            <View style={styles.guideContent}>
              <Text style={styles.guideTitle}>hrHPV Detected (not 16/18)</Text>
              <Text style={styles.guideText}>
                One of the other 12 high-risk types was found. Most infections clear naturally. A repeat test in 12 months is recommended, or co-testing with cytology.
              </Text>
            </View>
          </View>

          <View style={styles.guideDivider} />

          <View style={styles.guideItem}>
            <View style={styles.guideIcon}>
              <Ionicons name="alert-circle" size={28} color={COLORS.danger} />
            </View>
            <View style={styles.guideContent}>
              <Text style={styles.guideTitle}>HPV 16 or HPV 18 Detected</Text>
              <Text style={styles.guideText}>
                These two types account for ~70% of cervical cancers. Colposcopy referral is recommended regardless of cytology result.
              </Text>
            </View>
          </View>

          <View style={styles.guideDivider} />

          <View style={styles.guideItem}>
            <View style={styles.guideIcon}>
              <Ionicons name="flask-outline" size={28} color={COLORS.primary} />
            </View>
            <View style={styles.guideContent}>
              <Text style={styles.guideTitle}>How It Works</Text>
              <Text style={styles.guideText}>
                HPV-infected cells and free viral DNA shed into menstrual fluid. Your HealthHer pad collects a sample at home, which is then analysed by PCR in an ISO 15189-accredited lab — detecting the same 14 high-risk types as clinical tests.
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Support Section */}
      <View style={styles.section}>
        <View style={styles.supportCard}>
          <Ionicons name="chatbubbles" size={36} color={COLORS.primary} />
          <Text style={styles.supportTitle}>Questions About Your HPV Results?</Text>
          <Text style={styles.supportText}>
            Our health navigators can explain what your HPV test results mean and guide you on next steps.
          </Text>
          <TouchableOpacity style={styles.supportButton} onPress={() => setShowNavigatorModal(true)}>
            <Ionicons name="chatbubble-ellipses" size={20} color={COLORS.white} />
            <Text style={styles.supportButtonText}>Talk to Navigator</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ── Navigator Modal ── */}
      <Modal visible={showNavigatorModal} animationType="slide" presentationStyle="pageSheet">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Health Navigator</Text>
            <TouchableOpacity onPress={() => setShowNavigatorModal(false)}>
              <Ionicons name="close" size={28} color={COLORS.text} />
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
            <Text style={styles.navigatorIntro}>
              Our certified health navigators can explain your HPV results and guide you through next steps in the Swedish healthcare system.
            </Text>
            <View style={styles.availRow}>
              <View style={styles.availDot} />
              <Text style={styles.availText}>Navigators available now</Text>
            </View>
            {[
              { icon: 'chatbubble-ellipses', label: 'Chat with a Navigator', sub: 'Average response: 5 min', iconColor: COLORS.primary, bg: '#F2ECF8' },
              { icon: 'call', label: 'Call Us', sub: '+46 8 123 456 78 · Mon–Fri 08:00–17:00', iconColor: COLORS.success, bg: '#E8F5E9' },
              { icon: 'mail', label: 'Email Support', sub: 'support@healthher.se', iconColor: COLORS.warning, bg: '#FFF4E6' },
            ].map((item, i) => (
              <TouchableOpacity
                key={i}
                style={styles.navigatorOption}
                onPress={() => {
                  setShowNavigatorModal(false);
                  Alert.alert(item.label, `Opening ${item.label.toLowerCase()}...`);
                }}
              >
                <View style={[styles.navigatorOptionIcon, { backgroundColor: item.bg }]}>
                  <Ionicons name={item.icon} size={24} color={item.iconColor} />
                </View>
                <View style={styles.navigatorOptionBody}>
                  <Text style={styles.navigatorOptionLabel}>{item.label}</Text>
                  <Text style={styles.navigatorOptionSub}>{item.sub}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={COLORS.gray} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </Modal>
    </ScrollView>
  );
}

// Biomarker Row Component - FIXED LAYOUT
const BiomarkerRow = ({ label, value, normal, isNormal, showBar, currentValue, maxValue }) => (
  <View style={styles.biomarkerRow}>
    <View style={styles.biomarkerMain}>
      <View style={styles.biomarkerHeader}>
        <Text style={styles.biomarkerLabel}>{label}</Text>
        <View style={styles.biomarkerStatusIcon}>
          {isNormal ? (
            <Ionicons name="checkmark-circle" size={22} color={COLORS.success} />
          ) : (
            <Ionicons name="alert-circle" size={22} color={COLORS.warning} />
          )}
        </View>
      </View>
      <View style={styles.biomarkerValues}>
        <Text style={[styles.biomarkerValue, !isNormal && styles.biomarkerValueAbnormal]}>
          {value}
        </Text>
        <Text style={styles.biomarkerNormal}>Normal: {normal}</Text>
      </View>
      {showBar && (
        <View style={styles.biomarkerBar}>
          <View style={[
            styles.biomarkerBarFill, 
            { width: `${Math.min((currentValue / maxValue) * 100, 100)}%` },
            !isNormal && styles.biomarkerBarFillAbnormal
          ]} />
        </View>
      )}
    </View>
  </View>
);

// Risk Score Component
const RiskScore = ({ score }) => {
  const getScoreColor = () => {
    if (score === 'Low') return COLORS.success;
    if (score === 'Moderate') return COLORS.warning;
    return COLORS.danger;
  };

  return (
    <View style={[styles.riskScoreBox, { backgroundColor: `${getScoreColor()}20` }]}>
      <Text style={styles.riskScoreLabel}>Overall Risk Assessment</Text>
      <Text style={[styles.riskScoreValue, { color: getScoreColor() }]}>
        {score} Risk
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  modalContainer: { flex: 1, backgroundColor: COLORS.background },
  modalHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 16, backgroundColor: COLORS.white,
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
  },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.text },
  modalBody: { flex: 1, padding: 20 },
  navigatorIntro: { fontSize: 14, color: COLORS.gray, lineHeight: 22, marginBottom: 12 },
  availRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 20 },
  availDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.success },
  availText: { fontSize: 13, color: COLORS.success, fontWeight: '600' },
  navigatorOption: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white,
    borderRadius: 14, padding: 16, marginBottom: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  navigatorOptionIcon: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  navigatorOptionBody: { flex: 1 },
  navigatorOptionLabel: { fontSize: 15, fontWeight: 'bold', color: COLORS.text, marginBottom: 3 },
  navigatorOptionSub: { fontSize: 12, color: COLORS.gray },
  section: {
    paddingHorizontal: 16,
    marginTop: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 12,
  },
  exportText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
  },
  currentTestCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  processingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F0E7FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  processingInfo: {
    flex: 1,
  },
  processingTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  processingSubtitle: {
    fontSize: 13,
    color: COLORS.gray,
    marginTop: 4,
  },
  progressSection: {
    marginBottom: 16,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#F0F0F0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
  },
  progressLabel: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 8,
    fontWeight: '600',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusText: {
    fontSize: 13,
    color: COLORS.gray,
    marginLeft: 8,
  },
  notifyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F0F9FF',
    padding: 12,
    borderRadius: 12,
  },
  notifyButtonText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
    marginLeft: 8,
  },
  resultCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
    paddingVertical: 8,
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
    fontSize: 13,
    color: COLORS.gray,
  },
  resultType: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12,
  },
  resultSummary: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  resultSummaryText: {
    fontSize: 13,
    color: COLORS.text,
    lineHeight: 18,
    marginLeft: 8,
    flex: 1,
  },
  detailedResults: {
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  detailedTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 6,
  },
  detailedSubtitle: {
    fontSize: 12,
    color: COLORS.gray,
    lineHeight: 18,
    marginBottom: 16,
  },
  biomarkerSection: {
    marginBottom: 20,
  },
  biomarkerCategory: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  biomarkerRow: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  biomarkerMain: {
    flex: 1,
  },
  biomarkerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  biomarkerLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    flex: 1,
  },
  biomarkerStatusIcon: {
    marginLeft: 12,
  },
  biomarkerValues: {
    marginBottom: 8,
  },
  biomarkerValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.success,
    marginBottom: 2,
  },
  biomarkerValueAbnormal: {
    color: COLORS.warning,
  },
  biomarkerNormal: {
    fontSize: 12,
    color: COLORS.gray,
  },
  biomarkerBar: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    marginTop: 4,
  },
  biomarkerBarFill: {
    height: '100%',
    backgroundColor: COLORS.success,
    borderRadius: 3,
  },
  biomarkerBarFillAbnormal: {
    backgroundColor: COLORS.warning,
  },
  riskScoreBox: {
    padding: 12,
    borderRadius: 12,
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  riskScoreLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.text,
  },
  riskScoreValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  followUpBox: {
    flexDirection: 'row',
    backgroundColor: '#F0F9FF',
    padding: 10,
    borderRadius: 8,
    marginTop: 8,
  },
  followUpText: {
    fontSize: 12,
    color: COLORS.text,
    marginLeft: 8,
    flex: 1,
  },
  resultActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 12,
  },
  actionButtonText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
    marginLeft: 6,
  },
  guideCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  guideItem: {
    flexDirection: 'row',
  },
  guideIcon: {
    marginRight: 16,
  },
  guideContent: {
    flex: 1,
  },
  guideTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 6,
  },
  guideText: {
    fontSize: 13,
    color: COLORS.gray,
    lineHeight: 20,
  },
  guideDivider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginVertical: 16,
  },
  supportCard: {
    backgroundColor: '#F0E7FF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  supportTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 12,
    textAlign: 'center',
  },
  supportText: {
    fontSize: 13,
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
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 16,
  },
  supportButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
