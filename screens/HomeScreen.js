import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Alert,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, currentKit, trackingSteps, userProfile } from '../data/mockData';

export default function HomeScreen() {
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [orderStep, setOrderStep] = useState(1);
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  const daysUntilScreening = Math.ceil(
    (new Date(userProfile.nextScreeningDate) - new Date()) / (1000 * 60 * 60 * 24)
  );

  const handleOrderComplete = () => {
    setOrderStep(1);
    setShowOrderModal(false);
    Alert.alert('Order Confirmed! 🎉', 'Your Flora - H kit will be delivered via PostNord in 3–5 business days.');
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Hero Banner ── */}
      <View style={styles.heroBanner}>
        <View style={styles.heroCircle1} />
        <View style={styles.heroCircle2} />
        {/* Text in normal flow */}
        <View style={styles.heroTextBlock}>
          <Text style={styles.heroWelcome}>Welcome back,</Text>
          <Text style={styles.heroName}>{userProfile.name.split(' ')[0]} 👋</Text>
        </View>
        {/* Logo absolutely positioned — never affects banner height */}
        <View style={styles.heroLogoWrapper}>
          <Image
            source={require('../assets/logo.png')}
            style={styles.heroLogoImg}
            resizeMode="contain"
          />
        </View>
      </View>

      {/* ── Stats Row ── */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <View style={[styles.statIconBg, { backgroundColor: '#E8F5E9' }]}>
            <Ionicons name="shield-checkmark" size={20} color={COLORS.success} />
          </View>
          <Text style={styles.statNum}>3</Text>
          <Text style={styles.statLabel}>Tests Done</Text>
        </View>
        <View style={styles.statCard}>
          <View style={[styles.statIconBg, { backgroundColor: '#F2ECF8' }]}>
            <Ionicons name="flask" size={20} color={COLORS.primary} />
          </View>
          <Text style={styles.statNum}>1</Text>
          <Text style={styles.statLabel}>Processing</Text>
        </View>
        <View style={styles.statCard}>
          <View style={[styles.statIconBg, { backgroundColor: '#FFF4E6' }]}>
            <Ionicons name="calendar" size={20} color={COLORS.warning} />
          </View>
          <Text style={styles.statNum}>{daysUntilScreening}</Text>
          <Text style={styles.statLabel}>Days Left</Text>
        </View>
      </View>

      {/* ── Current Sample Tracking ── */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Current Sample</Text>
        <View style={styles.trackingCard}>
          <View style={styles.kitHeaderRow}>
            <View style={styles.kitIconBox}>
              <Ionicons name="flask" size={24} color={COLORS.primary} />
            </View>
            <View style={styles.kitInfo}>
              <Text style={styles.kitId}>{currentKit.id}</Text>
              <Text style={styles.kitType}>{currentKit.type}</Text>
            </View>
            <View style={styles.statusBadge}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>Processing</Text>
            </View>
          </View>
          <View style={styles.progressSection}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '75%' }]} />
            </View>
            <View style={styles.progressMeta}>
              <Text style={styles.progressLabel}>75% complete</Text>
              <Text style={styles.progressEta}>
                Ready by{' '}
                {new Date(currentKit.estimatedResultsDate).toLocaleDateString('sv-SE', {
                  month: 'short', day: 'numeric',
                })}
              </Text>
            </View>
          </View>
          <View style={styles.timelineRow}>
            {trackingSteps.map((step, index) => (
              <View key={step.id} style={styles.timelineItem}>
                <View style={[
                  styles.timelineDot,
                  step.status === 'completed' && styles.dotCompleted,
                  step.status === 'active' && styles.dotActive,
                ]}>
                  {step.status === 'completed' && (
                    <Ionicons name="checkmark" size={10} color={COLORS.white} />
                  )}
                  {step.status === 'active' && <View style={styles.dotPulse} />}
                </View>
                {index < trackingSteps.length - 1 && (
                  <View style={[styles.timelineLine, step.status === 'completed' && styles.lineCompleted]} />
                )}
              </View>
            ))}
          </View>
          <View style={styles.timelineLabels}>
            {trackingSteps.map((step) => (
              <Text key={step.id} style={[styles.timelineLabel, step.status === 'active' && styles.labelActive]}>
                {step.label.split(' ')[0]}
              </Text>
            ))}
          </View>
        </View>
      </View>

      {/* ── Quick Actions ── */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          <TouchableOpacity style={styles.actionCard} onPress={() => setShowOrderModal(true)}>
            <View style={[styles.actionIcon, { backgroundColor: '#F2ECF8' }]}>
              <Ionicons name="add-circle" size={26} color={COLORS.primary} />
            </View>
            <Text style={styles.actionLabel}>Order Kit</Text>
            <Text style={styles.actionSub}>Free PostNord delivery</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard}>
            <View style={[styles.actionIcon, { backgroundColor: '#E8F5E9' }]}>
              <Ionicons name="time" size={26} color={COLORS.success} />
            </View>
            <Text style={styles.actionLabel}>History</Text>
            <Text style={styles.actionSub}>3 past tests</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard} onPress={() => setShowScheduleModal(true)}>
            <View style={[styles.actionIcon, { backgroundColor: '#FFF4E6' }]}>
              <Ionicons name="calendar" size={26} color={COLORS.warning} />
            </View>
            <Text style={styles.actionLabel}>Schedule</Text>
            <Text style={styles.actionSub}>May 15, 2026</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard} onPress={() => setShowSupportModal(true)}>
            <View style={[styles.actionIcon, { backgroundColor: '#FFE5EC' }]}>
              <Ionicons name="chatbubbles" size={26} color={COLORS.accent} />
            </View>
            <Text style={styles.actionLabel}>Support</Text>
            <Text style={styles.actionSub}>Talk to a navigator</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ── Health Tip ── */}
      <View style={styles.section}>
        <View style={styles.tipCard}>
          <Text style={styles.tipEmoji}>💜</Text>
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>HPV & You</Text>
            <Text style={styles.tipText}>
              Most HPV infections clear naturally within 2 years. Regular testing identifies
              the small percentage that need follow-up — detecting them early makes treatment highly effective.
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.bottomPadding} />

      {/* ════ Order Kit Modal ════ */}
      <Modal visible={showOrderModal} animationType="slide" presentationStyle="pageSheet">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{orderStep === 3 ? '🎉 Order Confirmed!' : 'Order New Kit'}</Text>
            <TouchableOpacity onPress={() => { setShowOrderModal(false); setOrderStep(1); }}>
              <Ionicons name="close" size={28} color={COLORS.text} />
            </TouchableOpacity>
          </View>
          {orderStep < 3 && (
            <View style={styles.stepIndicator}>
              {[1, 2].map((s) => (
                <View key={s} style={[styles.stepDot, orderStep >= s && styles.stepDotActive]} />
              ))}
            </View>
          )}
          <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
            {orderStep === 1 && (
              <View>
                <View style={styles.kitOptionCard}>
                  <View style={styles.kitOptionHeader}>
                    <View style={styles.kitOptionIcon}>
                      <Ionicons name="flask" size={30} color={COLORS.primary} />
                    </View>
                    <View style={styles.kitOptionInfo}>
                      <Text style={styles.kitOptionTitle}>HPV Menstrual Pad Test</Text>
                      <Text style={styles.kitOptionSub}>At-home self-sampling · PCR DNA analysis</Text>
                    </View>
                    <Ionicons name="checkmark-circle" size={24} color={COLORS.primary} />
                  </View>
                  <View style={styles.kitFeatures}>
                    {['14 high-risk HPV types detected', 'HPV 16 & 18 individual genotyping', 'ISO 15189-accredited lab analysis', 'Results in 5–7 business days'].map((f, i) => (
                      <View key={i} style={styles.featureRow}>
                        <Ionicons name="checkmark" size={14} color={COLORS.success} />
                        <Text style={styles.featureText}>{f}</Text>
                      </View>
                    ))}
                  </View>
                </View>
                <View style={styles.shippingBanner}>
                  <Ionicons name="cube-outline" size={18} color={COLORS.primary} />
                  <Text style={styles.shippingText}>Free PostNord delivery · 3–5 business days</Text>
                </View>
                <TouchableOpacity style={styles.modalPrimaryBtn} onPress={() => setOrderStep(2)}>
                  <Text style={styles.modalPrimaryBtnText}>Continue to Delivery →</Text>
                </TouchableOpacity>
              </View>
            )}
            {orderStep === 2 && (
              <View>
                <Text style={styles.modalSectionLabel}>Delivery Address</Text>
                <View style={styles.addressCard}>
                  <Ionicons name="location" size={20} color={COLORS.primary} />
                  <View style={styles.addressBody}>
                    <Text style={styles.addressName}>{userProfile.name}</Text>
                    <Text style={styles.addressText}>{userProfile.address}</Text>
                  </View>
                </View>
                <TouchableOpacity style={styles.changeAddressLink}>
                  <Text style={styles.changeAddressText}>Use a different address</Text>
                </TouchableOpacity>
                <Text style={styles.modalSectionLabel}>Return Lab</Text>
                <View style={styles.addressCard}>
                  <Ionicons name="medkit" size={20} color={COLORS.primary} />
                  <View style={styles.addressBody}>
                    <Text style={styles.addressName}>{userProfile.labName}</Text>
                    <Text style={styles.addressText}>{userProfile.labAddress}</Text>
                  </View>
                </View>
                <TouchableOpacity style={styles.modalPrimaryBtn} onPress={() => setOrderStep(3)}>
                  <Text style={styles.modalPrimaryBtnText}>Confirm Order ✓</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.modalSecondaryBtn} onPress={() => setOrderStep(1)}>
                  <Text style={styles.modalSecondaryBtnText}>← Back</Text>
                </TouchableOpacity>
              </View>
            )}
            {orderStep === 3 && (
              <View style={styles.successScreen}>
                <View style={styles.successIconBox}>
                  <Ionicons name="checkmark-circle" size={80} color={COLORS.success} />
                </View>
                <Text style={styles.successTitle}>Kit On Its Way!</Text>
                <Text style={styles.successSubtitle}>
                  Your HPV Menstrual Pad Test kit will be delivered via PostNord in 3–5 business days.
                </Text>
                <View style={styles.successDetails}>
                  {[['Order ref', 'KIT-2026-001235'], ['Delivery to', userProfile.name], ['Carrier', 'PostNord'], ['Estimated arrival', '21–25 Feb 2026']].map(([label, value]) => (
                    <View key={label} style={styles.successRow}>
                      <Text style={styles.successLabel}>{label}</Text>
                      <Text style={styles.successValue}>{value}</Text>
                    </View>
                  ))}
                </View>
                <TouchableOpacity style={[styles.modalPrimaryBtn, { alignSelf: 'stretch' }]} onPress={handleOrderComplete}>
                  <Text style={styles.modalPrimaryBtnText}>Done ✓</Text>
                </TouchableOpacity>
              </View>
            )}
          </ScrollView>
        </View>
      </Modal>

      {/* ════ Support Modal ════ */}
      <Modal visible={showSupportModal} animationType="slide" presentationStyle="pageSheet">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Health Navigator</Text>
            <TouchableOpacity onPress={() => setShowSupportModal(false)}>
              <Ionicons name="close" size={28} color={COLORS.text} />
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
            <Text style={styles.supportIntro}>
              Our certified health navigators can explain your results and guide you through next steps in the Swedish healthcare system.
            </Text>
            <View style={styles.availabilityRow}>
              <View style={styles.availDot} />
              <Text style={styles.availText}>Navigators available now</Text>
            </View>
            {[
              { icon: 'chatbubble-ellipses', label: 'Chat with a Navigator', sub: 'Average response: 5 min', iconColor: COLORS.primary, bg: '#F2ECF8' },
              { icon: 'call', label: 'Call Us', sub: '+46 8 123 456 78 · Mon–Fri 08:00–17:00', iconColor: COLORS.success, bg: '#E8F5E9' },
              { icon: 'mail', label: 'Email Support', sub: 'support@flora-h.se', iconColor: COLORS.warning, bg: '#FFF4E6' },
            ].map((item, i) => (
              <TouchableOpacity key={i} style={styles.supportOption}>
                <View style={[styles.supportOptionIcon, { backgroundColor: item.bg }]}>
                  <Ionicons name={item.icon} size={24} color={item.iconColor} />
                </View>
                <View style={styles.supportOptionBody}>
                  <Text style={styles.supportOptionLabel}>{item.label}</Text>
                  <Text style={styles.supportOptionSub}>{item.sub}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={COLORS.gray} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </Modal>

      {/* ════ Schedule Modal ════ */}
      <Modal visible={showScheduleModal} animationType="slide" presentationStyle="pageSheet">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Screening Schedule</Text>
            <TouchableOpacity onPress={() => setShowScheduleModal(false)}>
              <Ionicons name="close" size={28} color={COLORS.text} />
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
            <View style={styles.scheduleHero}>
              <View style={styles.scheduleCalIcon}>
                <Ionicons name="calendar" size={40} color={COLORS.primary} />
              </View>
              <Text style={styles.scheduleNextDate}>
                {new Date(userProfile.nextScreeningDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
              </Text>
              <View style={styles.scheduleDaysPill}>
                <Text style={styles.scheduleDaysText}>{daysUntilScreening} days from today</Text>
              </View>
            </View>
            {[
              { icon: 'checkmark-circle', color: COLORS.success, label: 'Last test', value: 'August 15, 2025' },
              { icon: 'repeat', color: COLORS.primary, label: 'Recommended interval', value: 'Annual (NKCx guideline)' },
              { icon: 'flask', color: COLORS.primary, label: 'Test type', value: 'HPV Menstrual Pad Test' },
              { icon: 'pulse', color: COLORS.warning, label: 'Risk level', value: userProfile.riskFactors.riskScore },
            ].map((item, i) => (
              <View key={i} style={styles.scheduleRow}>
                <Ionicons name={item.icon} size={20} color={item.color} />
                <View style={styles.scheduleRowBody}>
                  <Text style={styles.scheduleLabel}>{item.label}</Text>
                  <Text style={styles.scheduleValue}>{item.value}</Text>
                </View>
              </View>
            ))}
            <TouchableOpacity
              style={[styles.modalPrimaryBtn, { marginTop: 8 }]}
              onPress={() => {
                setShowScheduleModal(false);
                Alert.alert('Reminder Set ✅', `We'll remind you 14 days and 1 day before your next screening on May 15, 2026.`);
              }}
            >
              <Ionicons name="notifications" size={18} color={COLORS.white} style={{ marginRight: 8 }} />
              <Text style={styles.modalPrimaryBtnText}>Set Reminder</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </Modal>
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { paddingBottom: 100 },

  /* Hero */
  heroBanner: {
    backgroundColor: '#9B7BB3',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 22,
    overflow: 'hidden',
    position: 'relative',
    minHeight: 110,
  },
  heroCircle1: {
    position: 'absolute', width: 200, height: 200, borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.07)', right: -60, top: -60,
  },
  heroCircle2: {
    position: 'absolute', width: 140, height: 140, borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.05)', left: -40, bottom: -40,
  },
  heroTextBlock: { paddingRight: 150 },
  heroLogoWrapper: {
    position: 'absolute',
    right: -8,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  heroLogoImg: {
    width: 165,
    height: 165,
  },
  heroWelcome: { fontSize: 16, color: 'rgba(255,255,255,0.85)', marginBottom: 4 },
  heroName: { fontSize: 30, fontWeight: 'bold', color: COLORS.white },
  heroAvatarChip: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: 'rgba(255,255,255,0.18)', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20 },
  heroAvatarCircle: { width: 26, height: 26, borderRadius: 13, backgroundColor: COLORS.white, alignItems: 'center', justifyContent: 'center' },
  heroAvatarInitials: { fontSize: 10, fontWeight: 'bold', color: '#9B7BB3' },
  heroAvatarText: { fontSize: 12, color: COLORS.white, fontWeight: '600' },

  /* Stats */
  statsRow: { flexDirection: 'row', paddingHorizontal: 16, marginTop: 16, marginBottom: 4, gap: 10 },
  statCard: {
    flex: 1, backgroundColor: COLORS.white, borderRadius: 16,
    paddingVertical: 14, paddingHorizontal: 8, alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 3,
  },
  statIconBg: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  statNum: { fontSize: 22, fontWeight: 'bold', color: COLORS.text },
  statLabel: { fontSize: 10, color: COLORS.gray, marginTop: 2, textAlign: 'center', fontWeight: '600' },

  /* Sections */
  section: { paddingHorizontal: 16, marginTop: 20 },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', color: COLORS.text, marginBottom: 12 },

  /* Tracking */
  trackingCard: {
    backgroundColor: COLORS.white, borderRadius: 16, padding: 18,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3,
  },
  kitHeaderRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  kitIconBox: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: '#F2ECF8',
    alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  kitInfo: { flex: 1 },
  kitId: { fontSize: 13, fontWeight: 'bold', color: COLORS.text },
  kitType: { fontSize: 11, color: COLORS.gray, marginTop: 2 },
  statusBadge: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#F2ECF8', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12,
  },
  statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.primary, marginRight: 6 },
  statusText: { fontSize: 11, color: COLORS.primary, fontWeight: '600' },
  progressSection: { marginBottom: 14 },
  progressBar: { height: 8, backgroundColor: '#F0F0F0', borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 4 },
  progressMeta: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  progressLabel: { fontSize: 11, color: COLORS.gray, fontWeight: '600' },
  progressEta: { fontSize: 11, color: COLORS.primary, fontWeight: '600' },
  timelineRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  timelineItem: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  timelineDot: { width: 20, height: 20, borderRadius: 10, backgroundColor: '#E0E0E0', alignItems: 'center', justifyContent: 'center' },
  dotCompleted: { backgroundColor: COLORS.success },
  dotActive: { backgroundColor: COLORS.primary },
  dotPulse: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.white },
  timelineLine: { flex: 1, height: 2, backgroundColor: '#E0E0E0' },
  lineCompleted: { backgroundColor: COLORS.success },
  timelineLabels: { flexDirection: 'row', justifyContent: 'space-between' },
  timelineLabel: { fontSize: 9, color: COLORS.gray, textAlign: 'center', flex: 1 },
  labelActive: { color: COLORS.primary, fontWeight: 'bold' },

  /* Actions */
  actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  actionCard: {
    width: '47%', backgroundColor: COLORS.white, borderRadius: 16, padding: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 8, elevation: 3,
  },
  actionIcon: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  actionLabel: { fontSize: 14, fontWeight: 'bold', color: COLORS.text, marginBottom: 2 },
  actionSub: { fontSize: 11, color: COLORS.gray },

  /* Tip */
  tipCard: {
    flexDirection: 'row', backgroundColor: '#F7F2FB', borderRadius: 16,
    padding: 16, borderWidth: 1, borderColor: '#E8DCF2', alignItems: 'flex-start',
  },
  tipEmoji: { fontSize: 28, marginRight: 14, marginTop: 2 },
  tipContent: { flex: 1 },
  tipTitle: { fontSize: 15, fontWeight: 'bold', color: COLORS.text, marginBottom: 6 },
  tipText: { fontSize: 13, color: COLORS.text, lineHeight: 20 },
  bottomPadding: { height: 20 },

  /* Shared Modal */
  modalContainer: { flex: 1, backgroundColor: COLORS.background },
  modalHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 16, backgroundColor: COLORS.white,
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
  },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.text },
  modalBody: { flex: 1, padding: 20 },
  stepIndicator: {
    flexDirection: 'row', justifyContent: 'center', gap: 8, paddingVertical: 12,
    backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
  },
  stepDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#E0E0E0' },
  stepDotActive: { backgroundColor: COLORS.primary, width: 24 },
  modalPrimaryBtn: {
    backgroundColor: COLORS.primary, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', paddingVertical: 16, borderRadius: 14, marginTop: 16,
  },
  modalPrimaryBtnText: { color: COLORS.white, fontSize: 16, fontWeight: 'bold' },
  modalSecondaryBtn: { alignItems: 'center', paddingVertical: 14, marginTop: 8 },
  modalSecondaryBtnText: { color: COLORS.gray, fontSize: 15, fontWeight: '600' },
  modalSectionLabel: {
    fontSize: 12, fontWeight: '700', color: COLORS.gray,
    textTransform: 'uppercase', letterSpacing: 0.8, marginTop: 20, marginBottom: 10,
  },

  /* Order Kit */
  kitOptionCard: {
    backgroundColor: COLORS.white, borderRadius: 16, padding: 18,
    borderWidth: 2, borderColor: COLORS.primary,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3,
  },
  kitOptionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  kitOptionIcon: {
    width: 52, height: 52, borderRadius: 26, backgroundColor: '#F2ECF8',
    alignItems: 'center', justifyContent: 'center', marginRight: 14,
  },
  kitOptionInfo: { flex: 1 },
  kitOptionTitle: { fontSize: 15, fontWeight: 'bold', color: COLORS.text, marginBottom: 3 },
  kitOptionSub: { fontSize: 12, color: COLORS.gray },
  kitFeatures: { gap: 8 },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  featureText: { fontSize: 13, color: COLORS.text },
  shippingBanner: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: '#F2ECF8', padding: 14, borderRadius: 12, marginTop: 14,
  },
  shippingText: { fontSize: 13, color: COLORS.primary, fontWeight: '600' },
  addressCard: {
    flexDirection: 'row', backgroundColor: COLORS.white, borderRadius: 14, padding: 16,
    alignItems: 'flex-start', gap: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  addressBody: { flex: 1 },
  addressName: { fontSize: 15, fontWeight: 'bold', color: COLORS.text, marginBottom: 4 },
  addressText: { fontSize: 13, color: COLORS.gray, lineHeight: 18 },
  changeAddressLink: { alignSelf: 'flex-end', marginTop: 8, marginBottom: 4 },
  changeAddressText: { fontSize: 13, color: COLORS.primary, fontWeight: '600' },
  successScreen: { alignItems: 'center', paddingTop: 20 },
  successIconBox: { marginBottom: 16 },
  successTitle: { fontSize: 24, fontWeight: 'bold', color: COLORS.text, marginBottom: 8, textAlign: 'center' },
  successSubtitle: { fontSize: 14, color: COLORS.gray, textAlign: 'center', lineHeight: 22, marginBottom: 24, paddingHorizontal: 8 },
  successDetails: {
    width: '100%', backgroundColor: COLORS.white, borderRadius: 16, padding: 16, marginBottom: 8,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  successRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  successLabel: { fontSize: 13, color: COLORS.gray },
  successValue: { fontSize: 13, fontWeight: '600', color: COLORS.text },

  /* Support */
  supportIntro: { fontSize: 14, color: COLORS.gray, lineHeight: 22, marginBottom: 12 },
  availabilityRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 20 },
  availDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.success },
  availText: { fontSize: 13, color: COLORS.success, fontWeight: '600' },
  supportOption: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white,
    borderRadius: 14, padding: 16, marginBottom: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  supportOptionIcon: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  supportOptionBody: { flex: 1 },
  supportOptionLabel: { fontSize: 15, fontWeight: 'bold', color: COLORS.text, marginBottom: 3 },
  supportOptionSub: { fontSize: 12, color: COLORS.gray },

  /* Schedule */
  scheduleHero: {
    alignItems: 'center', backgroundColor: COLORS.white, borderRadius: 16, padding: 24, marginBottom: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 8, elevation: 3,
  },
  scheduleCalIcon: {
    width: 72, height: 72, borderRadius: 36, backgroundColor: '#F2ECF8',
    alignItems: 'center', justifyContent: 'center', marginBottom: 14,
  },
  scheduleNextDate: { fontSize: 20, fontWeight: 'bold', color: COLORS.text, marginBottom: 8, textAlign: 'center' },
  scheduleDaysPill: { backgroundColor: '#F2ECF8', paddingHorizontal: 16, paddingVertical: 6, borderRadius: 20 },
  scheduleDaysText: { fontSize: 13, color: COLORS.primary, fontWeight: '600' },
  scheduleRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, borderRadius: 12,
    padding: 14, marginBottom: 8, gap: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 3, elevation: 1,
  },
  scheduleRowBody: { flex: 1 },
  scheduleLabel: { fontSize: 11, color: COLORS.gray, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.4, marginBottom: 2 },
  scheduleValue: { fontSize: 14, fontWeight: '600', color: COLORS.text },
});
