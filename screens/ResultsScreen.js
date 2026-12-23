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

// Evidence-based: WHO (2022), CDC, Lancet Oncol (Schiffman et al.), NKCx Sweden
const RESULT_MEANING = {
  Low: {
    color: COLORS.success,
    bg: '#E8F5E9',
    icon: 'checkmark-circle',
    tag: 'All clear',
    headline: 'Your result is reassuring',
    body: 'Your sample came back completely clear. No DNA from any high-risk HPV types was found — exactly the result you want.',
    stats: [
      { emoji: '📉', text: 'Less than 1% chance of developing cervical precancer over the next 10 years (WHO, 2022)' },
      { emoji: '🛡️', text: 'HPV-negative women have 70–200× lower risk than HPV-positive women' },
      { emoji: '✅', text: 'Safe enough to extend screening intervals to 3–5 years per national guidelines' },
    ],
    reassurance: 'No action needed. You are in the lowest possible risk category.',
    nextTest: 'Recommended next test: in 3–5 years',
  },
  Moderate: {
    color: COLORS.warning,
    bg: '#FFF8EE',
    icon: 'alert-circle',
    tag: 'HPV detected — not type 16 or 18',
    headline: 'Stay calm — most infections clear on their own',
    body: 'One of the other 12 high-risk HPV types was detected (e.g. 31, 33, 45…). These can sometimes cause cell changes, but are much less likely to lead to cancer than HPV 16 or 18.',
    types: [
      { name: 'HPV 31', risk: 'Moderate', color: COLORS.warning, detail: 'responsible for ~5% of cervical cancers globally' },
      { name: 'HPV 33', risk: 'Moderate', color: COLORS.warning, detail: 'responsible for ~3% of cervical cancers globally' },
      { name: 'HPV 45', risk: 'Moderate', color: COLORS.warning, detail: 'responsible for ~8% of cervical cancers globally' },
      { name: 'HPV 52 / 58 / others', risk: 'Moderate', color: COLORS.warning, detail: 'each individually responsible for <3% of cervical cancers' },
    ],
    typesNote: 'ℹ️ Standard tests do not identify which exact subtype was found — only that it is one of the 12 non-16/18 high-risk types. The table above is for general education only.',
    stats: [
      { emoji: '📊', text: '~90% of HPV infections clear naturally within 1–2 years (Lancet Oncol.)' },
      { emoji: '📉', text: 'Risk of precancer (CIN3+) over 10 years: ~2% — about 4× lower than HPV 16/18' },
      { emoji: '🚫', text: 'This result does NOT mean you have cancer or will develop it' },
    ],
    reassurance: 'No urgent clinic visit needed. A repeat test in 12 months is all that is required.',
    nextTest: 'Recommended: repeat HPV test in 12 months',
  },
  High: {
    color: COLORS.danger,
    bg: '#FFF0F0',
    icon: 'alert-circle',
    tag: 'HPV 16 or HPV 18 detected',
    headline: 'Important — but this is not a cancer diagnosis',
    body: 'HPV 16 and 18 are responsible for ~70% of cervical cancers worldwide. However, detecting them does not mean you have cancer. Cervical cancer develops slowly over 10–15 years — early detection gives excellent outcomes.',
    types: [
      { name: 'HPV 16', risk: 'Highest', color: COLORS.danger, detail: 'responsible for ~50% of all cervical cancers · strongest link to CIN3+' },
      { name: 'HPV 18', risk: 'High', color: COLORS.danger, detail: 'responsible for ~20% of all cervical cancers · often causes glandular type (adenocarcinoma)' },
    ],
    typesNote: 'ℹ️ Together HPV 16 and 18 account for ~70% of cervical cancers worldwide. This table shows general risk levels — it is not a cancer diagnosis.',
    stats: [
      { emoji: '⚠️', text: '10-year risk of precancer (CIN3+): ~17% for HPV16, ~13% for HPV18 — but most women will NOT develop cancer' },
      { emoji: '🔬', text: 'Early-stage cervical cancer is nearly 100% curable — this is exactly why screening exists' },
      { emoji: '📋', text: 'A colposcopy is a short, routine outpatient check — not an emergency nor a cancer treatment' },
    ],
    reassurance: 'Acting now by booking a follow-up gives you the best possible outcome.',
    nextTest: 'Recommended: colposcopy referral via 1177 or your gynaecologist',
  },
};

const WHATS_NEXT = {
  Low: {
    color: COLORS.success,
    bg: '#E8F5E9',
    icon: 'checkmark-circle',
    headline: "You're all clear — here's what's next",
    subtitle: 'No action needed right now. Just stay on track with your screening schedule.',
    steps: [
      { icon: 'calendar', color: COLORS.success, title: 'Note your next screening date', body: 'A negative result is valid for 3\u20135 years. Mark your calendar or wait for your NKCx invitation letter \u2014 no need to retest sooner.' },
      { icon: 'document-text', color: COLORS.success, title: 'Download your results PDF', body: 'Save your Flora\u2009-\u2009H report to your phone or share it with your GP. It includes your full biomarker panel and lab certification number.' },
      { icon: 'shield-checkmark', color: COLORS.success, title: 'Check your vaccination status', body: "Haven't had Gardasil\u00ae9? It's worth discussing with your GP \u2014 it protects against HPV 16, 18 and 7 other high-risk types even if you've been exposed before." },
    ],
    cta: null,
  },
  Moderate: {
    color: COLORS.warning,
    bg: '#FFF4E6',
    icon: 'information-circle',
    headline: 'Two steps — that\'s all you need to do',
    subtitle: 'No clinic visit needed. Just stay on schedule.',
    steps: [
      { icon: 'calendar', color: COLORS.warning, title: 'Book a repeat HPV test in 12 months', body: 'Schedule your next Flora\u2009-\u2009H test for August 2025. Or set a phone reminder right now so it stays on your radar.' },
      { icon: 'document-text', color: COLORS.warning, title: 'Download your results PDF', body: 'Save your report. If you see a GP for anything unrelated before your repeat test, hand them this PDF \u2014 they may want to note it in your file.' },
      { icon: 'medkit', color: COLORS.warning, title: 'Ask your GP about HPV vaccination', body: "If you haven't had Gardasil\u00ae9, it's a good time to ask. It doesn't treat this infection but protects against future HPV types including 16 and 18." },
    ],
    cta: null,
  },
  High: {
    color: COLORS.danger,
    bg: '#FFF0F0',
    icon: 'alert-circle',
    headline: 'Here\'s exactly what to do next',
    subtitle: 'A colposcopy appointment is the one concrete step to take. Here\'s how to get there.',
    steps: [
      { icon: 'call', color: COLORS.danger, title: 'Call 1177 or your gynaecologist today', body: 'Do not wait for your next scheduled appointment. Call 1177 or contact your gynaecologist directly and mention HPV 16/18 detection.' },
      { icon: 'chatbubble-ellipses', color: COLORS.danger, title: 'What to say', body: '\u201cJag har HPV typ 16 eller 18 p\u00e5visat i mitt Flora\u2009-\u2009H test och beh\u00f6ver en remiss till kolposkopi.\u201d\n\nIn English: \u201cI have HPV 16/18 detected and need a colposcopy referral.\u201d' },
      { icon: 'medkit', color: COLORS.danger, title: 'What to expect at colposcopy', body: 'A painless 15\u201320 min visual exam of the cervix with a magnifying instrument. A small biopsy may be taken. You can drive home afterwards.' },
      { icon: 'time', color: COLORS.danger, title: 'Timeline', body: 'Colposcopy is typically scheduled within 2\u20134 weeks of referral in Sweden. Pack your test PDF and any previous screening history.' },
      { icon: 'document-text', color: COLORS.danger, title: 'Bring your results PDF', body: 'Download your Flora\u2009-\u2009H PDF and share it with your doctor at the appointment.' },
    ],
    cta: { label: 'Talk to a Navigator', icon: 'chatbubbles' },
  },
};

export default function ResultsScreen() {
  const [expandedResult, setExpandedResult] = useState(null);
  const [showNavigatorModal, setShowNavigatorModal] = useState(false);
  const [whatsNextResult, setWhatsNextResult] = useState(null);
  const [meaningResult, setMeaningResult] = useState(null);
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
                    test.result === 'Other hrHPV Detected' && styles.resultBadgeWarning,
                    test.result === 'HPV 16/18 Detected' && styles.resultBadgeDanger,
                  ]}>
                    <Ionicons 
                      name={test.result === 'Normal' ? 'checkmark-circle' : 'alert-circle'} 
                      size={20} 
                      color={COLORS.white} 
                    />
                    <Text style={styles.resultBadgeText}>{test.result}</Text>
                  </View>
                  {test.result === 'HPV 16/18 Detected' && (
                    <View style={styles.followUpTag}>
                      <Ionicons name="time-outline" size={12} color={COLORS.danger} />
                      <Text style={styles.followUpTagText}>Needs Follow-up</Text>
                    </View>
                  )}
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
                        isDanger={test.detailedResults.hpvDNA.hpv16.value === 'Detected' || test.detailedResults.hpvDNA.hpv18.value === 'Detected'}
                      />
                      <BiomarkerRow
                        label="HPV 16 (highest oncogenic risk)"
                        value={test.detailedResults.hpvDNA.hpv16.value}
                        normal={test.detailedResults.hpvDNA.hpv16.normal}
                        isNormal={test.detailedResults.hpvDNA.hpv16.value === 'Not Detected'}
                        isDanger={true}
                      />
                      <BiomarkerRow
                        label="HPV 18 (second highest risk)"
                        value={test.detailedResults.hpvDNA.hpv18.value}
                        normal={test.detailedResults.hpvDNA.hpv18.normal}
                        isNormal={test.detailedResults.hpvDNA.hpv18.value === 'Not Detected'}
                        isDanger={true}
                      />
                      <BiomarkerRow
                        label="Other hrHPV (types 31, 33, 35, 39, 45, 51, 52, 56, 58, 59, 66, 68)"
                        value={test.detailedResults.hpvDNA.otherHrHpv.value}
                        normal={test.detailedResults.hpvDNA.otherHrHpv.normal}
                        isNormal={test.detailedResults.hpvDNA.otherHrHpv.value === 'Not Detected'}
                        isDanger={false}
                      />
                      <BiomarkerRow
                        label="Sample Quality"
                        value={test.detailedResults.hpvDNA.sampleQuality.value}
                        normal={test.detailedResults.hpvDNA.sampleQuality.normal}
                        isNormal={test.detailedResults.hpvDNA.sampleQuality.value === 'Adequate'}
                        isDanger={false}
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
              {/* Two action buttons: What this means + What's Next */}
              {(() => {
                const score = test.detailedResults?.hpvDNA?.riskScore ?? 'Low';
                const cfg = WHATS_NEXT[score] ?? WHATS_NEXT.Low;
                return (
                  <View style={styles.cardBtnRow}>
                    <TouchableOpacity
                      style={[styles.cardBtn, styles.cardBtnOutline, { borderColor: cfg.color }]}
                      onPress={() => setMeaningResult(test)}
                    >
                      <Ionicons name="information-circle-outline" size={16} color={cfg.color} />
                      <Text style={[styles.cardBtnText, { color: cfg.color }]}>What this means</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[styles.cardBtn, styles.cardBtnFilled, { backgroundColor: cfg.color }]}
                      onPress={() => setWhatsNextResult(test)}
                    >
                      <Ionicons name="arrow-forward-circle" size={16} color={COLORS.white} />
                      <Text style={[styles.cardBtnText, { color: COLORS.white }]}>What&apos;s Next?</Text>
                    </TouchableOpacity>
                  </View>
                );
              })()}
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
                HPV-infected cells and free viral DNA shed into menstrual fluid. Your Flora - H pad collects a sample at home, which is then analysed by PCR in an ISO 15189-accredited lab — detecting the same 14 high-risk types as clinical tests.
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

      {/* ── What This Means Modal ── */}
      {meaningResult && (() => {
        const score = meaningResult.detailedResults?.hpvDNA?.riskScore ?? 'Low';
        const cfg = RESULT_MEANING[score] ?? RESULT_MEANING.Low;
        return (
          <Modal visible={!!meaningResult} animationType="slide" presentationStyle="pageSheet">
            <View style={styles.modalContainer}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>What this means</Text>
                <TouchableOpacity onPress={() => setMeaningResult(null)}>
                  <Ionicons name="close" size={28} color={COLORS.text} />
                </TouchableOpacity>
              </View>
              <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
                {/* Tag + headline */}
                <View style={[styles.mnTag, { backgroundColor: cfg.bg }]}>
                  <Ionicons name={cfg.icon} size={18} color={cfg.color} />
                  <Text style={[styles.mnTagText, { color: cfg.color }]}>{cfg.tag}</Text>
                </View>
                <Text style={styles.mnHeadline}>{cfg.headline}</Text>
                <Text style={styles.mnBody}>{cfg.body}</Text>
                {/* Stats */}
                <Text style={styles.mnStatsTitle}>What the research says</Text>
                {cfg.stats.map((s, i) => (
                  <View key={i} style={styles.mnStatRow}>
                    <Text style={styles.mnStatEmoji}>{s.emoji}</Text>
                    <Text style={styles.mnStatText}>{s.text}</Text>
                  </View>
                ))}
                {/* Detected HPV types breakdown */}
                {cfg.types && (
                  <>
                    <Text style={[styles.mnStatsTitle, { marginTop: 20 }]}>Risk level by HPV type</Text>
                    {cfg.types.map((t, i) => (
                      <View key={i} style={[styles.mnTypeRow, { borderLeftColor: t.color }]}>
                        <View style={styles.mnTypeTop}>
                          <Text style={[styles.mnTypeName, { color: t.color }]}>{t.name}</Text>
                          <View style={[styles.mnTypeRiskBadge, { backgroundColor: t.color + '20', borderColor: t.color }]}>
                            <Text style={[styles.mnTypeRiskText, { color: t.color }]}>{t.risk} risk</Text>
                          </View>
                        </View>
                        <Text style={styles.mnTypeDetail}>{t.detail}</Text>
                      </View>
                    ))}
                    <Text style={styles.mnTypesNote}>{cfg.typesNote}</Text>
                  </>
                )}
                {/* Reassurance box */}
                <View style={[styles.mnReassure, { borderColor: cfg.color, backgroundColor: cfg.bg }]}>
                  <Ionicons name="shield-checkmark" size={18} color={cfg.color} />
                  <Text style={[styles.mnReassureText, { color: cfg.color }]}>{cfg.reassurance}</Text>
                </View>
                {/* Next test */}
                <View style={styles.mnNextTest}>
                  <Ionicons name="calendar-outline" size={16} color={COLORS.gray} />
                  <Text style={styles.mnNextTestText}>{cfg.nextTest}</Text>
                </View>
                {/* Sources */}
                <Text style={styles.mnSources}>Sources: WHO (2022), CDC, Lancet Oncology, NKCx Sweden</Text>
                <View style={{ height: 30 }} />
              </ScrollView>
            </View>
          </Modal>
        );
      })()}

      {/* ── What's Next Modal ── */}
      {whatsNextResult && (() => {
        const score = whatsNextResult.detailedResults?.hpvDNA?.riskScore ?? 'Low';
        const cfg = WHATS_NEXT[score] ?? WHATS_NEXT.Low;
        return (
          <Modal visible={!!whatsNextResult} animationType="slide" presentationStyle="pageSheet">
            <View style={styles.modalContainer}>
              <View style={[styles.modalHeader, { borderBottomColor: '#F0F0F0' }]}>
                <Text style={styles.modalTitle}>What&apos;s Next?</Text>
                <TouchableOpacity onPress={() => setWhatsNextResult(null)}>
                  <Ionicons name="close" size={28} color={COLORS.text} />
                </TouchableOpacity>
              </View>
              <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
                {/* Risk banner */}
                <View style={[styles.wnBanner, { backgroundColor: cfg.bg }]}>
                  <Ionicons name={cfg.icon} size={36} color={cfg.color} />
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={[styles.wnBannerTitle, { color: cfg.color }]}>{cfg.headline}</Text>
                    <Text style={styles.wnBannerSub}>{cfg.subtitle}</Text>
                  </View>
                </View>
                {/* Steps */}
                {cfg.steps.map((step, i) => (
                  <View key={i} style={styles.wnStep}>
                    <View style={[styles.wnStepNum, { backgroundColor: `${step.color}18` }]}>
                      <Ionicons name={step.icon} size={20} color={step.color} />
                    </View>
                    <View style={styles.wnStepBody}>
                      <Text style={styles.wnStepTitle}>{step.title}</Text>
                      <Text style={styles.wnStepText}>{step.body}</Text>
                    </View>
                  </View>
                ))}
                {/* CTA */}
                {cfg.cta && (
                  <TouchableOpacity
                    style={[styles.wnCta, { backgroundColor: cfg.color }]}
                    onPress={() => { setWhatsNextResult(null); setShowNavigatorModal(true); }}
                  >
                    <Ionicons name={cfg.cta.icon} size={20} color={COLORS.white} />
                    <Text style={styles.wnCtaText}>{cfg.cta.label}</Text>
                  </TouchableOpacity>
                )}
                <View style={{ height: 30 }} />
              </ScrollView>
            </View>
          </Modal>
        );
      })()}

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
              { icon: 'mail', label: 'Email Support', sub: 'support@flora-h.se', iconColor: COLORS.warning, bg: '#FFF4E6' },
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
const BiomarkerRow = ({ label, value, normal, isNormal, isDanger, showBar, currentValue, maxValue }) => {
  const abnormalColor = isDanger ? COLORS.danger : COLORS.warning;
  return (
  <View style={styles.biomarkerRow}>
    <View style={styles.biomarkerMain}>
      <View style={styles.biomarkerHeader}>
        <Text style={styles.biomarkerLabel}>{label}</Text>
        <View style={styles.biomarkerStatusIcon}>
          {isNormal ? (
            <Ionicons name="checkmark-circle" size={22} color={COLORS.success} />
          ) : (
            <Ionicons name="alert-circle" size={22} color={abnormalColor} />
          )}
        </View>
      </View>
      <View style={styles.biomarkerValues}>
        <Text style={[styles.biomarkerValue, !isNormal && { color: abnormalColor }]}>
          {value}
        </Text>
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
};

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
  resultBadgeDanger: {
    backgroundColor: COLORS.danger,
  },
  followUpTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 5,
    alignSelf: 'flex-start',
    backgroundColor: '#FFF0F0',
    borderWidth: 1,
    borderColor: COLORS.danger,
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  followUpTagText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.danger,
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
    color: COLORS.danger,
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
  /* What's Next button (inline in result card) */
  whatsNextBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1.5,
  },
  whatsNextBtnText: {
    fontSize: 14,
    fontWeight: '700',
  },
  /* What's Next modal */
  wnBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  wnBannerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  wnBannerSub: {
    fontSize: 13,
    color: COLORS.gray,
    lineHeight: 19,
  },
  wnStep: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  wnStepNum: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    flexShrink: 0,
  },
  wnStepBody: { flex: 1 },
  wnStepTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  wnStepText: {
    fontSize: 13,
    color: COLORS.gray,
    lineHeight: 19,
  },
  wnCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 15,
    borderRadius: 14,
    marginTop: 8,
  },
  wnCtaText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: 'bold',
  },
  /* Two-button row on result card */
  cardBtnRow: {
    flexDirection: 'column',
    gap: 10,
    marginTop: 12,
  },
  cardBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 11,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  cardBtnOutline: {
    borderWidth: 1.5,
    backgroundColor: 'transparent',
  },
  cardBtnFilled: {
    borderWidth: 0,
  },
  cardBtnText: {
    fontSize: 13,
    fontWeight: '700',
  },
  /* What This Means modal */
  mnTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 14,
  },
  mnTagText: {
    fontSize: 13,
    fontWeight: '700',
  },
  mnHeadline: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
    lineHeight: 26,
  },
  mnBody: {
    fontSize: 14,
    color: COLORS.text,
    lineHeight: 21,
    marginBottom: 20,
  },
  mnStatsTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.gray,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 10,
  },
  mnStatRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 10,
  },
  mnStatEmoji: {
    fontSize: 16,
    lineHeight: 22,
    flexShrink: 0,
  },
  mnStatText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.text,
    lineHeight: 20,
  },
  mnReassure: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    borderWidth: 1.5,
    borderRadius: 12,
    padding: 14,
    marginTop: 18,
    marginBottom: 12,
  },
  mnReassureText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 19,
  },
  mnNextTest: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.lightGray,
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
  },
  mnNextTestText: {
    fontSize: 13,
    color: COLORS.gray,
    fontWeight: '600',
    flex: 1,
  },
  mnSources: {
    fontSize: 11,
    color: COLORS.gray,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  mnTypeRow: {
    borderLeftWidth: 3,
    paddingLeft: 12,
    paddingVertical: 8,
    marginBottom: 10,
    backgroundColor: COLORS.lightGray,
    borderRadius: 8,
  },
  mnTypeTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  mnTypeName: {
    fontSize: 14,
    fontWeight: '700',
  },
  mnTypeRiskBadge: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  mnTypeRiskText: {
    fontSize: 11,
    fontWeight: '700',
  },
  mnTypeDetail: {
    fontSize: 12,
    color: COLORS.gray,
    lineHeight: 17,
  },
  mnTypesNote: {
    fontSize: 12,
    color: COLORS.gray,
    fontStyle: 'italic',
    marginBottom: 16,
    lineHeight: 17,
  },
});
