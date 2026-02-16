import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Platform,
  StatusBar
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, currentKit, trackingSteps, userProfile, appTaglines } from '../data/mockData';

export default function HomeScreen() {
  const daysUntilScreening = Math.ceil(
    (new Date(userProfile.nextScreeningDate) - new Date()) / (1000 * 60 * 60 * 24)
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      
      {/* Custom Header with Logo and Tagline */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Ionicons name="heart" size={28} color={COLORS.white} />
          </View>
          <View style={styles.headerText}>
            <Text style={styles.appName}>HealthHer</Text>
            <Text style={styles.tagline}>{appTaglines.main}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <Ionicons name="notifications-outline" size={24} color={COLORS.text} />
          <View style={styles.notificationBadge} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeText}>Welcome back,</Text>
          <Text style={styles.userName}>{userProfile.name.split(' ')[0]} 👋</Text>
          <Text style={styles.welcomeSubtext}>{appTaglines.secondary}</Text>
        </View>

        {/* Quick Stats - Modern Cards */}
        <View style={styles.statsContainer}>
          <View style={[styles.statCard, styles.statCardPrimary]}>
            <Ionicons name="shield-checkmark" size={32} color={COLORS.white} />
            <View style={styles.statContent}>
              <Text style={styles.statNumberWhite}>3</Text>
              <Text style={styles.statLabelWhite}>Tests Completed</Text>
            </View>
          </View>
          <View style={[styles.statCard, styles.statCardSecondary]}>
            <Ionicons name="calendar" size={32} color={COLORS.white} />
            <View style={styles.statContent}>
              <Text style={styles.statNumberWhite}>{daysUntilScreening}</Text>
              <Text style={styles.statLabelWhite}>Days Until Next</Text>
            </View>
          </View>
        </View>

        {/* Sample Tracking - Modern Design */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Current Sample</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>Track</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.trackingCard}>
            <View style={styles.trackingHeader}>
              <View style={styles.trackingIconContainer}>
                <Ionicons name="flask" size={28} color={COLORS.primary} />
              </View>
              <View style={styles.trackingHeaderInfo}>
                <Text style={styles.kitId}>{currentKit.id}</Text>
                <Text style={styles.kitType}>{currentKit.type}</Text>
              </View>
              <View style={styles.statusBadge}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>Processing</Text>
              </View>
            </View>

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: '75%' }]} />
              </View>
              <Text style={styles.progressText}>75% Complete</Text>
            </View>

            {/* Timeline - Compact Modern Version */}
            <View style={styles.timelineCompact}>
              {trackingSteps.map((step, index) => (
                <View key={step.id} style={styles.timelineItemCompact}>
                  <View style={[
                    styles.timelineDot,
                    step.status === 'completed' && styles.timelineDotCompleted,
                    step.status === 'active' && styles.timelineDotActive,
                  ]}>
                    {step.status === 'completed' && (
                      <Ionicons name="checkmark" size={12} color={COLORS.white} />
                    )}
                  </View>
                  {index < trackingSteps.length - 1 && (
                    <View style={[
                      styles.timelineLineCompact,
                      step.status === 'completed' && styles.timelineLineCompleted,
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
                  step.status === 'active' && styles.timelineLabelActive
                ]}>
                  {step.label.split(' ')[0]}
                </Text>
              ))}
            </View>

            {/* Estimate Box */}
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

        {/* Quick Actions - Modern Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionCard}>
              <View style={[styles.actionIcon, { backgroundColor: '#F0E7FF' }]}>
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

        {/* Health Insight - Animated Card */}
        <View style={styles.section}>
          <View style={styles.insightCard}>
            <View style={styles.insightIcon}>
              <Ionicons name="bulb" size={28} color={COLORS.warning} />
            </View>
            <View style={styles.insightContent}>
              <Text style={styles.insightTitle}>💡 Did You Know?</Text>
              <Text style={styles.insightText}>
                Regular screening can detect changes before symptoms appear. Early detection increases treatment success rates by up to 90%.
              </Text>
              <TouchableOpacity style={styles.learnMoreButton}>
                <Text style={styles.learnMoreText}>Learn more</Text>
                <Ionicons name="arrow-forward" size={14} color={COLORS.primary} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Bottom Padding for tab bar */}
        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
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
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerText: {
    justifyContent: 'center',
  },
  appName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  tagline: {
    fontSize: 11,
    color: COLORS.gray,
    marginTop: 2,
  },
  notificationButton: {
    position: 'relative',
    padding: 8,
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.danger,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100, // Extra padding for tab bar
  },
  welcomeSection: {
    backgroundColor: COLORS.white,
    padding: 24,
    paddingTop: 20,
  },
  welcomeText: {
    fontSize: 15,
    color: COLORS.gray,
    fontWeight: '500',
  },
  userName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 4,
    marginBottom: 8,
  },
  welcomeSubtext: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginTop: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    flexDirection: 'row',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  statCardPrimary: {
    backgroundColor: COLORS.primary,
  },
  statCardSecondary: {
    backgroundColor: COLORS.secondary,
  },
  statContent: {
    marginLeft: 12,
    flex: 1,
  },
  statNumberWhite: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  statLabelWhite: {
    fontSize: 11,
    color: COLORS.white,
    marginTop: 2,
    opacity: 0.9,
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 28,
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
  },
  seeAllText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
  },
  trackingCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  trackingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  trackingIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F0E7FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  trackingHeaderInfo: {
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
  progressContainer: {
    marginBottom: 20,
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
    borderRadius: 4,
  },
  progressText: {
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
  timelineItemCompact: {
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
  timelineDotCompleted: {
    backgroundColor: COLORS.success,
  },
  timelineDotActive: {
    backgroundColor: COLORS.primary,
  },
  timelineLineCompact: {
    flex: 1,
    height: 2,
    backgroundColor: '#E0E0E0',
  },
  timelineLineCompleted: {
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
  timelineLabelActive: {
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
  insightCard: {
    backgroundColor: '#FFF9E6',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#FFE5A3',
  },
  insightIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  insightContent: {
    flex: 1,
  },
  insightTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
  },
  insightText: {
    fontSize: 13,
    color: COLORS.text,
    lineHeight: 20,
    marginBottom: 12,
  },
  learnMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  learnMoreText: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: '600',
    marginRight: 4,
  },
  bottomPadding: {
    height: 40,
  },
});
