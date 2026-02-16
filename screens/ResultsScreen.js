import React, { useState } from 'react';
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
  const [expandedResult, setExpandedResult] = useState(null);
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
                  <Text style={styles.detailedTitle}>📊 Detailed Biomarker Results</Text>
                  
                  {/* Cervical Results */}
                  {test.detailedResults.cervical && (
                    <View style={styles.biomarkerSection}>
                      <Text style={styles.biomarkerCategory}>Cervical Screening</Text>
                      <BiomarkerRow 
                        label="HPV Status"
                        value={test.detailedResults.cervical.hpv.value}
                        normal={test.detailedResults.cervical.hpv.normal}
                        isNormal={test.detailedResults.cervical.hpv.value === test.detailedResults.cervical.hpv.normal}
                      />
                      <BiomarkerRow 
                        label="Cytology"
                        value={test.detailedResults.cervical.cytology.value}
                        normal={test.detailedResults.cervical.cytology.normal}
                        isNormal={test.detailedResults.cervical.cytology.value === test.detailedResults.cervical.cytology.normal}
                      />
                      <RiskScore score={test.detailedResults.cervical.riskScore} />
                      {test.detailedResults.cervical.followUp && (
                        <View style={styles.followUpBox}>
                          <Ionicons name="information-circle" size={16} color={COLORS.primary} />
                          <Text style={styles.followUpText}>{test.detailedResults.cervical.followUp}</Text>
                        </View>
                      )}
                    </View>
                  )}

                  {/* Ovarian Results */}
                  {test.detailedResults.ovarian && (
                    <View style={styles.biomarkerSection}>
                      <Text style={styles.biomarkerCategory}>Ovarian Screening</Text>
                      <BiomarkerRow 
                        label="CA-125"
                        value={`${test.detailedResults.ovarian.ca125.value} ${test.detailedResults.ovarian.ca125.unit}`}
                        normal={test.detailedResults.ovarian.ca125.normal}
                        isNormal={test.detailedResults.ovarian.ca125.value < 35}
                        showBar
                        currentValue={test.detailedResults.ovarian.ca125.value}
                        maxValue={50}
                      />
                      <BiomarkerRow 
                        label="HE4"
                        value={`${test.detailedResults.ovarian.he4.value} ${test.detailedResults.ovarian.he4.unit}`}
                        normal={test.detailedResults.ovarian.he4.normal}
                        isNormal={test.detailedResults.ovarian.he4.value < 70}
                        showBar
                        currentValue={test.detailedResults.ovarian.he4.value}
                        maxValue={100}
                      />
                      <RiskScore score={test.detailedResults.ovarian.riskScore} />
                    </View>
                  )}

                  {/* Endometrial Results */}
                  {test.detailedResults.endometrial && (
                    <View style={styles.biomarkerSection}>
                      <Text style={styles.biomarkerCategory}>Endometrial Screening</Text>
                      <BiomarkerRow 
                        label="Endometrial Thickness"
                        value={`${test.detailedResults.endometrial.thickness.value} ${test.detailedResults.endometrial.thickness.unit}`}
                        normal={test.detailedResults.endometrial.thickness.normal}
                        isNormal={test.detailedResults.endometrial.thickness.value < 11}
                        showBar
                        currentValue={test.detailedResults.endometrial.thickness.value}
                        maxValue={15}
                      />
                      <BiomarkerRow 
                        label="Biomarkers"
                        value={test.detailedResults.endometrial.biomarkers.value}
                        normal={test.detailedResults.endometrial.biomarkers.normal}
                        isNormal={test.detailedResults.endometrial.biomarkers.value === 'Normal'}
                      />
                      <RiskScore score={test.detailedResults.endometrial.riskScore} />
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
              <Text style={styles.guideTitle}>Normal Results</Text>
              <Text style={styles.guideText}>
                All biomarkers within normal range. Continue regular screening schedule.
              </Text>
            </View>
          </View>
          
          <View style={styles.guideDivider} />
          
          <View style={styles.guideItem}>
            <View style={styles.guideIcon}>
              <Ionicons name="alert-circle" size={28} color={COLORS.warning} />
            </View>
            <View style={styles.guideContent}>
              <Text style={styles.guideTitle}>Needs Follow-up</Text>
              <Text style={styles.guideText}>
                Markers require additional testing. We'll help you schedule follow-up care.
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Support Section */}
      <View style={styles.section}>
        <View style={styles.supportCard}>
          <Ionicons name="chatbubbles" size={36} color={COLORS.primary} />
          <Text style={styles.supportTitle}>Questions About Your Results?</Text>
          <Text style={styles.supportText}>
            Our health navigators are here to help you understand your results.
          </Text>
          <TouchableOpacity style={styles.supportButton}>
            <Ionicons name="call-outline" size={20} color={COLORS.white} />
            <Text style={styles.supportButtonText}>Talk to Navigator</Text>
          </TouchableOpacity>
        </View>
      </View>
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
