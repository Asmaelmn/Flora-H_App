import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, currentKit, trackingSteps, userProfile } from '../data/mockData';

export default function HomeScreen() {
  const daysUntilScreening = Math.ceil(
    (new Date(userProfile.nextScreeningDate) - new Date()) / (1000 * 60 * 60 * 24)
  );

  return (
    <ScrollView style={styles.container}>
      {/* Welcome Header */}
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeText}>Welcome back,</Text>
        <Text style={styles.userName}>{userProfile.name.split(' ')[0]} 👋</Text>
      </View>

      {/* Quick Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Ionicons name="shield-checkmark" size={28} color={COLORS.success} />
          <Text style={styles.statNumber}>2</Text>
          <Text style={styles.statLabel}>Tests Completed</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="calendar-outline" size={28} color={COLORS.primary} />
          <Text style={styles.statNumber}>{daysUntilScreening}</Text>
          <Text style={styles.statLabel}>Days to Next</Text>
        </View>
      </View>

      {/* Sample Tracking */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Current Sample Status</Text>
        <View style={styles.trackingCard}>
          <View style={styles.kitHeader}>
            <Ionicons name="cube" size={24} color={COLORS.primary} />
            <View style={styles.kitInfo}>
              <Text style={styles.kitId}>{currentKit.id}</Text>
              <Text style={styles.kitType}>{currentKit.type}</Text>
            </View>
          </View>

          <View style={styles.timeline}>
            {trackingSteps.map((step, index) => (
              <View key={step.id} style={styles.timelineItem}>
                <View style={styles.timelineMarker}>
                  <View style={[
                    styles.markerDot,
                    step.status === 'completed' && styles.markerCompleted,
                    step.status === 'active' && styles.markerActive,
                  ]}>
                    {step.status === 'completed' && (
                      <Ionicons name="checkmark" size={16} color={COLORS.white} />
                    )}
                    {step.status === 'active' && (
                      <View style={styles.activePulse} />
                    )}
                  </View>
                  {index < trackingSteps.length - 1 && (
                    <View style={[
                      styles.markerLine,
                      step.status === 'completed' && styles.lineCompleted,
                    ]} />
                  )}
                </View>
                <View style={styles.timelineContent}>
                  <Text style={[
                    styles.stepLabel,
                    step.status === 'active' && styles.stepActive,
                  ]}>
                    {step.label}
                  </Text>
                  <Text style={styles.stepDate}>{step.date}</Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.estimateBox}>
            <Ionicons name="time-outline" size={20} color={COLORS.primary} />
            <Text style={styles.estimateText}>
              Results expected by {new Date(currentKit.estimatedResultsDate).toLocaleDateString('en-US', {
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
            <Ionicons name="cube-outline" size={32} color={COLORS.primary} />
            <Text style={styles.actionText}>Order New Kit</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard}>
            <Ionicons name="document-text-outline" size={32} color={COLORS.secondary} />
            <Text style={styles.actionText}>View History</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard}>
            <Ionicons name="calendar-outline" size={32} color={COLORS.accent} />
            <Text style={styles.actionText}>Schedule Visit</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard}>
            <Ionicons name="help-circle-outline" size={32} color={COLORS.primary} />
            <Text style={styles.actionText}>Get Support</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Health Tip */}
      <View style={styles.section}>
        <View style={styles.tipCard}>
          <Ionicons name="bulb" size={24} color={COLORS.warning} />
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>Health Tip of the Day</Text>
            <Text style={styles.tipText}>
              Regular screening can detect changes before symptoms appear. Early detection increases treatment success rates by up to 90%.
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
  welcomeSection: {
    backgroundColor: COLORS.white,
    padding: 24,
    paddingTop: 16,
  },
  welcomeText: {
    fontSize: 16,
    color: COLORS.gray,
  },
  userName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginTop: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 32,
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
  section: {
    paddingHorizontal: 16,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 12,
  },
  trackingCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  kitHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F7FAFC',
  },
  kitInfo: {
    marginLeft: 12,
    flex: 1,
  },
  kitId: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  kitType: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 2,
  },
  timeline: {
    paddingLeft: 8,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  timelineMarker: {
    alignItems: 'center',
    marginRight: 16,
  },
  markerDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.lightGray,
    borderWidth: 2,
    borderColor: COLORS.gray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerCompleted: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },
  markerActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  activePulse: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.white,
  },
  markerLine: {
    width: 2,
    flex: 1,
    backgroundColor: COLORS.gray,
    marginTop: 4,
    minHeight: 32,
  },
  lineCompleted: {
    backgroundColor: COLORS.success,
  },
  timelineContent: {
    flex: 1,
    paddingTop: 4,
    paddingBottom: 12,
  },
  stepLabel: {
    fontSize: 16,
    color: COLORS.text,
    fontWeight: '500',
  },
  stepActive: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  stepDate: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 2,
  },
  estimateBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.lightGray,
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
  },
  estimateText: {
    fontSize: 14,
    color: COLORS.text,
    marginLeft: 8,
    fontWeight: '500',
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    width: '48%',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionText: {
    fontSize: 14,
    color: COLORS.text,
    marginTop: 12,
    textAlign: 'center',
    fontWeight: '500',
  },
  tipCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF9E6',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#FFE5A3',
  },
  tipContent: {
    flex: 1,
    marginLeft: 12,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  tipText: {
    fontSize: 13,
    color: COLORS.text,
    lineHeight: 18,
  },
  bottomPadding: {
    height: 32,
  },
});
