import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { COLORS, educationContent, faqs } from '../data/mockData';

export default function LearnScreen() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedFaq, setExpandedFaq] = useState(null);

  const categories = ['All', 'HPV', 'Testing', 'Prevention', 'General'];

  const filteredContent = selectedCategory === 'All' 
    ? educationContent 
    : educationContent.filter(item => item.category === selectedCategory);

  const featuredContent = educationContent.filter(item => item.featured);

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Learn Info Card - Same style as Profile */}
      <View style={styles.section}>
        <View style={styles.learnCard}>
          <View style={styles.learnCircle}>
            <Ionicons name="school" size={32} color={COLORS.white} />
          </View>
          <View style={styles.learnInfo}>
            <Text style={styles.learnTitle}>Knowledge is Power</Text>
            <Text style={styles.learnSubtitle}>Early detection saves lives</Text>
          </View>
        </View>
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
                  <Text style={styles.thumbnailEmoji}>{item.thumbnail}</Text>
                  <View style={styles.playButton}>
                    <Ionicons name="play" size={24} color={COLORS.white} />
                  </View>
                </View>
                <View style={styles.featuredInfo}>
                  <View style={styles.categoryBadge}>
                    <Text style={styles.categoryBadgeText}>{item.category}</Text>
                  </View>
                  <Text style={styles.featuredTitle} numberOfLines={2}>{item.title}</Text>
                  <View style={styles.metaRow}>
                    <Ionicons name="time-outline" size={14} color={COLORS.gray} />
                    <Text style={styles.metaText}>{item.duration}</Text>
                    <Ionicons name="eye-outline" size={14} color={COLORS.gray} style={{marginLeft: 12}} />
                    <Text style={styles.metaText}>{item.views}</Text>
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
          <Text style={styles.sectionTitle}>Videos & Articles</Text>
          <Text style={styles.resultsCount}>{filteredContent.length}</Text>
        </View>
        
        {filteredContent.map((item) => (
          <TouchableOpacity key={item.id} style={styles.contentCard}>
            <View style={styles.contentThumbnail}>
              <Text style={styles.contentEmoji}>{item.thumbnail}</Text>
              <View style={styles.playOverlay}>
                <Ionicons name="play-circle" size={48} color={COLORS.white} />
              </View>
              <View style={styles.durationBadge}>
                <Text style={styles.durationText}>{item.duration}</Text>
              </View>
            </View>
            <View style={styles.contentInfo}>
              <View style={styles.contentCategoryBadge}>
                <Text style={styles.contentCategoryText}>{item.category}</Text>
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
            <Text style={styles.factText}>Survival with early detection</Text>
          </View>
          <View style={styles.factCard}>
            <Text style={styles.factEmoji}>⏰</Text>
            <Text style={styles.factTitle}>3 years</Text>
            <Text style={styles.factText}>Screening frequency</Text>
          </View>
          <View style={styles.factCard}>
            <Text style={styles.factEmoji}>🏠</Text>
            <Text style={styles.factTitle}>At Home</Text>
            <Text style={styles.factText}>Screen from home</Text>
          </View>
          <View style={styles.factCard}>
            <Text style={styles.factEmoji}>💜</Text>
            <Text style={styles.factTitle}>HPV Test</Text>
            <Text style={styles.factText}>Menstrual blood screening</Text>
          </View>
        </View>
      </View>

      {/* FAQs */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Common Questions</Text>
        <View style={styles.faqContainer}>
          {faqs.map((faq, index) => (
            <TouchableOpacity 
              key={index}
              style={styles.faqItem}
              onPress={() => setExpandedFaq(expandedFaq === index ? null : index)}
            >
              <View style={styles.faqQuestion}>
                <Ionicons name="help-circle" size={22} color={COLORS.primary} />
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
    marginBottom: 24,
  },
  learnCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  learnCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  learnInfo: {
    flex: 1,
  },
  learnTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  learnSubtitle: {
    fontSize: 14,
    color: COLORS.gray,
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
    paddingBottom: 12,
    paddingTop: 4,
    gap: 16,
  },
  featuredCard: {
    width: 280,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  featuredThumbnail: {
    height: 160,
    backgroundColor: '#F0E8F5',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden',
  },
  thumbnailEmoji: {
    fontSize: 56,
  },
  playButton: {
    position: 'absolute',
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(155, 123, 179, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuredInfo: {
    padding: 16,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#F0E8F5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  categoryBadgeText: {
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
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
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
    backgroundColor: '#F0E8F5',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  contentEmoji: {
    fontSize: 48,
  },
  playOverlay: {
    position: 'absolute',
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
  contentCategoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 8,
  },
  contentCategoryText: {
    fontSize: 10,
    color: COLORS.gray,
    fontWeight: '600',
    textTransform: 'uppercase',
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
  faqQuestionText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    flex: 1,
    lineHeight: 20,
    marginLeft: 12,
  },
  faqAnswer: {
    fontSize: 13,
    color: COLORS.gray,
    lineHeight: 20,
    marginTop: 12,
    marginLeft: 34,
  },
  bottomPadding: {
    height: 40,
  },
});
