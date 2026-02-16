import React, { useState } from 'react';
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
import { COLORS, educationContent, faqs } from '../data/mockData';

export default function LearnScreen() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedFaq, setExpandedFaq] = useState(null);

  const categories = ['All', 'Cervical', 'Ovarian', 'Endometrial', 'General', 'How-To'];

  const filteredContent = selectedCategory === 'All' 
    ? educationContent 
    : educationContent.filter(item => item.category === selectedCategory);

  const featuredContent = educationContent.filter(item => item.featured);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      
      {/* Custom Header */}
      <View style={styles.customHeader}>
        <View>
          <Text style={styles.headerTitle}>Learn</Text>
          <Text style={styles.headerSubtitle}>Knowledge is power</Text>
        </View>
        <TouchableOpacity style={styles.searchButton}>
          <Ionicons name="search-outline" size={24} color={COLORS.text} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.heroIcon}>
            <Ionicons name="bulb" size={32} color={COLORS.white} />
          </View>
          <Text style={styles.heroTitle}>Early Detection Saves Lives</Text>
          <Text style={styles.heroSubtitle}>
            Learn about cancer screening, understand your health, and make informed decisions
          </Text>
        </View>

        {/* Featured Content */}
        {featuredContent.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Featured</Text>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.featuredScroll}
            >
              {featuredContent.map((item) => (
                <TouchableOpacity key={item.id} style={styles.featuredCard}>
                  <View style={styles.featuredThumbnail}>
                    <Text style={styles.featuredEmoji}>{item.thumbnail}</Text>
                    <View style={styles.featuredPlayButton}>
                      <Ionicons name="play" size={24} color={COLORS.white} />
                    </View>
                  </View>
                  <View style={styles.featuredInfo}>
                    <View style={styles.featuredBadge}>
                      <Text style={styles.featuredBadgeText}>{item.category}</Text>
                    </View>
                    <Text style={styles.featuredTitle} numberOfLines={2}>{item.title}</Text>
                    <View style={styles.featuredMeta}>
                      <Ionicons name="time-outline" size={14} color={COLORS.gray} />
                      <Text style={styles.featuredDuration}>{item.duration}</Text>
                      <Ionicons name="eye-outline" size={14} color={COLORS.gray} style={{marginLeft: 12}} />
                      <Text style={styles.featuredViews}>{item.views}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Category Filter */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Browse by Category</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryScroll}
          >
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryChip,
                  selectedCategory === category && styles.categoryChipActive
                ]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text style={[
                  styles.categoryText,
                  selectedCategory === category && styles.categoryTextActive
                ]}>
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Educational Content */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Educational Videos</Text>
            <Text style={styles.resultsCount}>{filteredContent.length} videos</Text>
          </View>
          
          {filteredContent.map((item) => (
            <TouchableOpacity key={item.id} style={styles.contentCard}>
              <View style={styles.contentThumbnail}>
                <Text style={styles.thumbnailEmoji}>{item.thumbnail}</Text>
                <View style={styles.playOverlay}>
                  <Ionicons name="play-circle" size={48} color={COLORS.white} />
                </View>
                <View style={styles.durationBadge}>
                  <Text style={styles.durationText}>{item.duration}</Text>
                </View>
              </View>
              <View style={styles.contentInfo}>
                <View style={styles.contentHeader}>
                  <View style={styles.contentCategoryBadge}>
                    <Text style={styles.contentCategoryText}>{item.category}</Text>
                  </View>
                </View>
                <Text style={styles.contentTitle}>{item.title}</Text>
                <Text style={styles.contentDescription} numberOfLines={2}>
                  {item.description}
                </Text>
                <View style={styles.contentMeta}>
                  <Ionicons name="eye-outline" size={14} color={COLORS.gray} />
                  <Text style={styles.contentViews}>{item.views} views</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Facts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Facts</Text>
          <View style={styles.factsGrid}>
            <View style={styles.factCard}>
              <Text style={styles.factEmoji}>🎯</Text>
              <Text style={styles.factTitle}>90%+</Text>
              <Text style={styles.factText}>
                Survival rate with early detection
              </Text>
            </View>
            <View style={styles.factCard}>
              <Text style={styles.factEmoji}>⏰</Text>
              <Text style={styles.factTitle}>3-5 years</Text>
              <Text style={styles.factText}>
                Recommended screening frequency
              </Text>
            </View>
            <View style={styles.factCard}>
              <Text style={styles.factEmoji}>💪</Text>
              <Text style={styles.factTitle}>Prevention</Text>
              <Text style={styles.factText}>
                Regular screening prevents most cancers
              </Text>
            </View>
            <View style={styles.factCard}>
              <Text style={styles.factEmoji}>🏠</Text>
              <Text style={styles.factTitle}>At Home</Text>
              <Text style={styles.factText}>
                Screen conveniently from your home
              </Text>
            </View>
          </View>
        </View>

        {/* FAQs */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          <View style={styles.faqContainer}>
            {faqs.map((faq, index) => (
              <TouchableOpacity 
                key={index}
                style={styles.faqItem}
                onPress={() => setExpandedFaq(expandedFaq === index ? null : index)}
                activeOpacity={0.7}
              >
                <View style={styles.faqQuestion}>
                  <View style={styles.faqIconCircle}>
                    <Ionicons 
                      name="help-circle" 
                      size={20} 
                      color={COLORS.primary} 
                    />
                  </View>
                  <Text style={styles.faqQuestionText}>{faq.question}</Text>
                  <Ionicons 
                    name={expandedFaq === index ? 'chevron-up' : 'chevron-down'} 
                    size={20} 
                    color={COLORS.gray} 
                  />
                </View>
                {expandedFaq === index && (
                  <Text style={styles.faqAnswer}>{faq.answer}</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Myths vs Facts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Myths vs Facts</Text>
          
          <View style={styles.mythCard}>
            <View style={styles.mythHeader}>
              <View style={styles.mythIconCircle}>
                <Ionicons name="close-circle" size={24} color={COLORS.danger} />
              </View>
              <Text style={styles.mythLabel}>MYTH</Text>
            </View>
            <Text style={styles.mythText}>
              "Screening is painful and embarrassing"
            </Text>
            
            <View style={styles.mythDivider} />
            
            <View style={styles.factHeader}>
              <View style={styles.factIconCircle}>
                <Ionicons name="checkmark-circle" size={24} color={COLORS.success} />
              </View>
              <Text style={styles.factLabel}>FACT</Text>
            </View>
            <Text style={styles.factText}>
              Home screening kits are comfortable, private, and can be done in minutes. No clinic visit required!
            </Text>
          </View>

          <View style={styles.mythCard}>
            <View style={styles.mythHeader}>
              <View style={styles.mythIconCircle}>
                <Ionicons name="close-circle" size={24} color={COLORS.danger} />
              </View>
              <Text style={styles.mythLabel}>MYTH</Text>
            </View>
            <Text style={styles.mythText}>
              "I don't have symptoms, so I don't need screening"
            </Text>
            
            <View style={styles.mythDivider} />
            
            <View style={styles.factHeader}>
              <View style={styles.factIconCircle}>
                <Ionicons name="checkmark-circle" size={24} color={COLORS.success} />
              </View>
              <Text style={styles.factLabel}>FACT</Text>
            </View>
            <Text style={styles.factText}>
              Early-stage cancers rarely cause symptoms. Screening detects changes before you feel anything wrong.
            </Text>
          </View>
        </View>

        {/* Resources */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Additional Resources</Text>
          
          <TouchableOpacity style={styles.resourceCard}>
            <View style={[styles.resourceIcon, { backgroundColor: '#F0E7FF' }]}>
              <Ionicons name="book-outline" size={28} color={COLORS.primary} />
            </View>
            <View style={styles.resourceInfo}>
              <Text style={styles.resourceTitle}>Download Our Guide</Text>
              <Text style={styles.resourceSubtitle}>Complete screening handbook (PDF)</Text>
            </View>
            <Ionicons name="download-outline" size={24} color={COLORS.gray} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.resourceCard}>
            <View style={[styles.resourceIcon, { backgroundColor: '#E8F5E9' }]}>
              <Ionicons name="location-outline" size={28} color={COLORS.secondary} />
            </View>
            <View style={styles.resourceInfo}>
              <Text style={styles.resourceTitle}>Find a Specialist</Text>
              <Text style={styles.resourceSubtitle}>Healthcare providers near you</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color={COLORS.gray} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.resourceCard}>
            <View style={[styles.resourceIcon, { backgroundColor: '#FFE5EC' }]}>
              <Ionicons name="people-outline" size={28} color={COLORS.accent} />
            </View>
            <View style={styles.resourceInfo}>
              <Text style={styles.resourceTitle}>Community Support</Text>
              <Text style={styles.resourceSubtitle}>Connect with others</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color={COLORS.gray} />
          </TouchableOpacity>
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
  searchButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  heroSection: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingVertical: 32,
    alignItems: 'center',
  },
  heroIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 14,
    color: COLORS.white,
    textAlign: 'center',
    lineHeight: 20,
    opacity: 0.9,
  },
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  resultsCount: {
    fontSize: 13,
    color: COLORS.gray,
  },
  featuredScroll: {
    paddingHorizontal: 16,
    gap: 16,
  },
  featuredCard: {
    width: 280,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  featuredThumbnail: {
    height: 160,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  featuredEmoji: {
    fontSize: 56,
  },
  featuredPlayButton: {
    position: 'absolute',
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuredInfo: {
    padding: 16,
  },
  featuredBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#F0E7FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  featuredBadgeText: {
    fontSize: 11,
    color: COLORS.primary,
    fontWeight: '600',
  },
  featuredTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 12,
    lineHeight: 22,
  },
  featuredMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featuredDuration: {
    fontSize: 12,
    color: COLORS.gray,
    marginLeft: 4,
  },
  featuredViews: {
    fontSize: 12,
    color: COLORS.gray,
    marginLeft: 4,
  },
  categoryScroll: {
    paddingHorizontal: 16,
    gap: 8,
  },
  categoryChip: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  categoryChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  categoryText: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: COLORS.white,
  },
  contentCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    marginBottom: 16,
    marginHorizontal: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  contentThumbnail: {
    height: 140,
    backgroundColor: '#F0F0F0',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  thumbnailEmoji: {
    fontSize: 48,
  },
  playOverlay: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  durationBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  durationText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '600',
  },
  contentInfo: {
    padding: 16,
  },
  contentHeader: {
    marginBottom: 8,
  },
  contentCategoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  contentCategoryText: {
    fontSize: 10,
    color: COLORS.gray,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  contentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 6,
    lineHeight: 22,
  },
  contentDescription: {
    fontSize: 13,
    color: COLORS.gray,
    lineHeight: 18,
    marginBottom: 10,
  },
  contentMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contentViews: {
    fontSize: 12,
    color: COLORS.gray,
    marginLeft: 4,
  },
  factsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 12,
  },
  factCard: {
    width: '48%',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  factEmoji: {
    fontSize: 32,
    marginBottom: 12,
  },
  factTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 6,
    textAlign: 'center',
  },
  factText: {
    fontSize: 12,
    color: COLORS.gray,
    textAlign: 'center',
    lineHeight: 16,
  },
  faqContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    marginHorizontal: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  faqItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  faqQuestion: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  faqIconCircle: {
    marginRight: 12,
  },
  faqQuestionText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    flex: 1,
    lineHeight: 20,
  },
  faqAnswer: {
    fontSize: 13,
    color: COLORS.gray,
    lineHeight: 20,
    marginTop: 12,
    marginLeft: 44,
  },
  mythCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  mythHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  mythIconCircle: {
    marginRight: 12,
  },
  mythLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.danger,
    letterSpacing: 1,
  },
  mythText: {
    fontSize: 14,
    color: COLORS.text,
    fontStyle: 'italic',
    lineHeight: 20,
  },
  mythDivider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginVertical: 16,
  },
  factHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  factIconCircle: {
    marginRight: 12,
  },
  factLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.success,
    letterSpacing: 1,
  },
  factText: {
    fontSize: 14,
    color: COLORS.text,
    lineHeight: 20,
  },
  resourceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  resourceIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  resourceInfo: {
    flex: 1,
  },
  resourceTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  resourceSubtitle: {
    fontSize: 13,
    color: COLORS.gray,
  },
  bottomPadding: {
    height: 40,
  },
});
