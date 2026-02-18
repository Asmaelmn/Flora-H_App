import { Ionicons } from '@expo/vector-icons';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { COLORS, currentKit, trackingSteps, userProfile } from '../data/mockData';

export default function HomeScreen() {
  const daysUntilScreening = Math.ceil(
    (new Date(userProfile.nextScreeningDate) - new Date()) / (1000 * 60 * 60 * 24)
  );

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* User Welcome Card with Logo */}
      <View style={styles.section}>
        <View style={styles.welcomeCard}>
          <View style={styles.logoContainer}>
            <Image 
              source={require('../assets/logo.png')} 
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>
          <View style={styles.welcomeInfo}>
            <Text style={styles.welcomeText}>Welcome back,</Text>
            <Text style={styles.userName}>{userProfile.name.split(' ')[0]} 👋</Text>
          </View>
        </View>
      </View>

      {/* Quick Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Ionicons name="shield-checkmark" size={28} color={COLORS.success} />
          <Text style={styles.statNumber}>3</Text>
          <Text style={styles.statLabel}>Tests Done</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="calendar" size={28} color={COLORS.primary} />
          <Text style={styles.statNumber}>{daysUntilScreening}</Text>
          <Text style={styles.statLabel}>Days to Next</Text>
        </View>
      </View>

      {/* Sample Tracking */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Current Sample</Text>
        <View style={styles.trackingCard}>
          <View style={styles.kitHeader}>
            <View style={styles.kitIconContainer}>
              <Ionicons name="flask" size={28} color={COLORS.primary} />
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

          {/* Progress Bar */}
          <View style={styles.progressSection}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '75%' }]} />
            </View>
            <Text style={styles.progressLabel}>75% Complete</Text>
          </View>

          {/* Timeline Compact */}
          <View style={styles.timelineCompact}>
            {trackingSteps.map((step, index) => (
              <View key={step.id} style={styles.timelineItem}>
                <View style={[
                  styles.timelineDot,
                  step.status === 'completed' && styles.dotCompleted,
                  step.status === 'active' && styles.dotActive,
                ]}>
                  {step.status === 'completed' && (
                    <Ionicons name="checkmark" size={12} color={COLORS.white} />
                  )}
                </View>
                {index < trackingSteps.length - 1 && (
                  <View style={[
                    styles.timelineLine,
                    step.status === 'completed' && styles.lineCompleted,
                  ]} />
                )}
              </View>
            ))}
          </View>

          {/* Timeline Labels */}
          <View style={styles.timelineLabels}>
            {trackingSteps.map((step) => (
              <Text key={step.id} style={[
                styles.timelineLabel,
                step.status === 'active' && styles.labelActive
              ]}>
                {step.label.split(' ')[0]}
              </Text>
            ))}
          </View>

          {/* Estimate */}
          <View style={styles.estimateBox}>
            <Ionicons name="time" size={18} color={COLORS.primary} />
            <Text style={styles.estimateText}>
              Results ready by {new Date(currentKit.estimatedResultsDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric'
              })}
            </Text>
          </View>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          <TouchableOpacity style={styles.actionCard}>
            <View style={[styles.actionIcon, { backgroundColor: '#F0E8F5' }]}>
              <Ionicons name="add-circle" size={28} color={COLORS.primary} />
            </View>
            <Text style={styles.actionText}>Order Kit</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionCard}>
            <View style={[styles.actionIcon, { backgroundColor: '#E8F5E9' }]}>
              <Ionicons name="time" size={28} color={COLORS.secondary} />
            </View>
            <Text style={styles.actionText}>History</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionCard}>
            <View style={[styles.actionIcon, { backgroundColor: '#FFE5EC' }]}>
              <Ionicons name="calendar" size={28} color={COLORS.accent} />
            </View>
            <Text style={styles.actionText}>Schedule</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionCard}>
            <View style={[styles.actionIcon, { backgroundColor: '#FFF4E6' }]}>
              <Ionicons name="chatbubbles" size={28} color={COLORS.warning} />
            </View>
            <Text style={styles.actionText}>Support</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Health Tip */}
      <View style={styles.section}>
        <View style={styles.tipCard}>
          <View style={styles.tipIcon}>
            <Ionicons name="bulb" size={28} color={COLORS.warning} />
          </View>
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>💡 Did You Know?</Text>
            <Text style={styles.tipText}>
              Regular HPV screening can detect changes before symptoms appear. Early detection increases treatment success rates by up to 90%.
            </Text>
          </View>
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
  scrollContent: {
    paddingBottom: 100,
    paddingTop: 16,
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  welcomeCard: {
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
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 40,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    overflow: 'hidden',
  },
  logoImage: {
    width: 150,
    height: 150,
  },
  welcomeInfo: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 20,
    color: COLORS.gray,
    marginBottom: 4,
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 20,
    gap: 12,
  },
  statCard: {
    flex: 1,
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
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 4,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 12,
  },
  trackingCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  kitHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  kitIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F0E8F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  kitInfo: {
    flex: 1,
  },
  kitId: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  kitType: {
    fontSize: 11,
    color: COLORS.gray,
    marginTop: 2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F9FF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
    marginRight: 6,
  },
  statusText: {
    fontSize: 11,
    color: COLORS.primary,
    fontWeight: '600',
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
  timelineCompact: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  timelineDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#E0E0E0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotCompleted: {
    backgroundColor: COLORS.success,
  },
  dotActive: {
    backgroundColor: COLORS.primary,
  },
  timelineLine: {
    flex: 1,
    height: 2,
    backgroundColor: '#E0E0E0',
  },
  lineCompleted: {
    backgroundColor: COLORS.success,
  },
  timelineLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  timelineLabel: {
    fontSize: 9,
    color: COLORS.gray,
    textAlign: 'center',
    flex: 1,
  },
  labelActive: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  estimateBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 12,
    borderRadius: 12,
  },
  estimateText: {
    fontSize: 13,
    color: COLORS.text,
    marginLeft: 8,
    fontWeight: '600',
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    width: '48%',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  actionText: {
    fontSize: 13,
    color: COLORS.text,
    fontWeight: '600',
    textAlign: 'center',
  },
  tipCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF9E6',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#FFE5A3',
  },
  tipIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 6,
  },
  tipText: {
    fontSize: 13,
    color: COLORS.text,
    lineHeight: 20,
  },
  bottomPadding: {
    height: 40,
  },
});
