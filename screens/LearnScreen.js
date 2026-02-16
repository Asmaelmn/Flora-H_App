import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, educationContent, faqs } from '../data/mockData';

export default function LearnScreen() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedFaq, setExpandedFaq] = useState(null);

  const categories = ['All', 'Cervical', 'Ovarian', 'Endometrial', 'General'];

  const filteredContent = selectedCategory === 'All' 
    ? educationContent 
    : educationContent.filter(item => item.category === selectedCategory);

  return (
    <ScrollView style={styles.container}>
      {/* Hero Section */}
      <View style={styles.heroSection}>
        <Ionicons name="school" size={48} color={COLORS.primary} />
        <Text style={styles.heroTitle}>Knowledge is Power</Text>
        <Text style={styles.heroSubtitle}>
          Learn about cancer screening, understand your health, and make informed decisions.
        </Text>
      </View>

      {/* Category Filter */}
      <View style={styles.section}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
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
        <Text style={styles.sectionTitle}>Educational Videos</Text>
        {filteredContent.map((item) => (
          <TouchableOpacity key={item.id} style={styles.contentCard}>
            <View style={styles.contentThumbnail}>
              <Text style={styles.thumbnailEmoji}>{item.thumbnail}</Text>
              <View style={styles.playOverlay}>
                <Ionicons name="play-circle" size={40} color={COLORS.white} />
              </View>
            </View>
            <View style={styles.contentInfo}>
              <View style={styles.contentHeader}>
                <Text style={styles.contentTitle}>{item.title}</Text>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryBadgeText}>{item.category}</Text>
                </View>
              </View>
              <Text style={styles.contentDescription}>{item.description}</Text>
              <View style={styles.contentMeta}>
                <Ionicons name="time-outline" size={14} color={COLORS.gray} />
                <Text style={styles.contentDuration}>{item.duration}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Quick Facts */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Facts</Text>
        <View style={styles.factsContainer}>
          <View style={styles.factCard}>
            <Text style={styles.factEmoji}>🎯</Text>
            <Text style={styles.factTitle}>Early Detection</Text>
            <Text style={styles.factText}>
              When detected early, cervical cancer has a 90%+ survival rate
            </Text>
          </View>
          <View style={styles.factCard}>
            <Text style={styles.factEmoji}>⏰</Text>
            <Text style={styles.factTitle}>Screening Frequency</Text>
            <Text style={styles.factText}>
              Most women should screen every 3-5 years depending on age and risk
            </Text>
          </View>
          <View style={styles.factCard}>
            <Text style={styles.factEmoji}>💪</Text>
            <Text style={styles.factTitle}>Prevention Works</Text>
            <Text style={styles.factText}>
              Regular screening can prevent most cervical cancers from developing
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
            >
              <View style={styles.faqQuestion}>
                <Ionicons 
                  name="help-circle" 
                  size={24} 
                  color={COLORS.primary} 
                />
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
        <View style={styles.mythsCard}>
          <View style={styles.mythItem}>
            <View style={styles.mythHeader}>
              <Ionicons name="close-circle" size={24} color={COLORS.danger} />
              <Text style={styles.mythLabel}>MYTH</Text>
            </View>
            <Text style={styles.mythText}>
              "Screening is painful and embarrassing"
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.factItem}>
            <View style={styles.factHeader}>
              <Ionicons name="checkmark-circle" size={24} color={COLORS.success} />
              <Text style={styles.factLabel}>FACT</Text>
            </View>
            <Text style={styles.factItemText}>
              Home screening kits are comfortable, private, and can be done in minutes. No clinic visit required!
            </Text>
          </View>
        </View>

        <View style={styles.mythsCard}>
          <View style={styles.mythItem}>
            <View style={styles.mythHeader}>
              <Ionicons name="close-circle" size={24} color={COLORS.danger} />
              <Text style={styles.mythLabel}>MYTH</Text>
            </View>
            <Text style={styles.mythText}>
              "I don't have symptoms, so I don't need screening"
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.factItem}>
            <View style={styles.factHeader}>
              <Ionicons name="checkmark-circle" size={24} color={COLORS.success} />
              <Text style={styles.factLabel}>FACT</Text>
            </View>
            <Text style={styles.factItemText}>
              Early-stage cancers rarely cause symptoms. Screening detects changes before you feel anything wrong.
            </Text>
          </View>
        </View>
      </View>

      {/* Resources */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Additional Resources</Text>
        <TouchableOpacity style={styles.resourceCard}>
          <Ionicons name="book-outline" size={28} color={COLORS.primary} />
          <View style={styles.resourceInfo}>
            <Text style={styles.resourceTitle}>Download Our Guide</Text>
            <Text style={styles.resourceSubtitle}>Complete screening handbook (PDF)</Text>
          </View>
          <Ionicons name="download-outline" size={24} color={COLORS.gray} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.resourceCard}>
          <Ionicons name="globe-outline" size={28} color={COLORS.secondary} />
          <View style={styles.resourceInfo}>
            <Text style={styles.resourceTitle}>Find a Specialist</Text>
            <Text style={styles.resourceSubtitle}>Search healthcare providers near you</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={COLORS.gray} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.resourceCard}>
          <Ionicons name="chatbubbles-outline" size={28} color={COLORS.accent} />
          <View style={styles.resourceInfo}>
            <Text style={styles.resourceTitle}>Community Support</Text>
            <Text style={styles.resourceSubtitle}>Connect with others on their health journey</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={COLORS.gray} />
        </TouchableOpacity>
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
  heroSection: {
    backgroundColor: COLORS.white,
    padding: 32,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 16,
  },
  heroSubtitle: {
    fontSize: 14,
    color: COLORS.gray,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 20,
  },
  categoryScroll: {
    flexDirection: 'row',
  },
  categoryChip: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 12,
  },
  contentCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  contentThumbnail: {
    height: 140,
    backgroundColor: COLORS.lightGray,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  thumbnailEmoji: {
    fontSize: 48,
  },
  playOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentInfo: {
    padding: 16,
  },
  contentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  contentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    flex: 1,
    marginRight: 8,
  },
  categoryBadge: {
    backgroundColor: COLORS.lightGray,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  categoryBadgeText: {
    fontSize: 10,
    color: COLORS.gray,
    fontWeight: '600',
  },
  contentDescription: {
    fontSize: 13,
    color: COLORS.gray,
    lineHeight: 18,
    marginBottom: 8,
  },
  contentMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contentDuration: {
    fontSize: 12,
    color: COLORS.gray,
    marginLeft: 4,
  },
  factsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  factCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    width: '48%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  factEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  factTitle: {
    fontSize: 14,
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
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  faqItem: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
    padding: 16,
  },
  faqQuestion: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  faqQuestionText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    flex: 1,
    marginLeft: 12,
  },
  faqAnswer: {
    fontSize: 14,
    color: COLORS.gray,
    lineHeight: 20,
    marginTop: 12,
    marginLeft: 36,
  },
  mythsCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  mythItem: {
    marginBottom: 12,
  },
  mythHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  mythLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.danger,
    marginLeft: 8,
  },
  mythText: {
    fontSize: 14,
    color: COLORS.text,
    fontStyle: 'italic',
    marginLeft: 32,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginVertical: 12,
  },
  factItem: {
    marginTop: 12,
  },
  factHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  factLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.success,
    marginLeft: 8,
  },
  factItemText: {
    fontSize: 14,
    color: COLORS.text,
    lineHeight: 20,
    marginLeft: 32,
  },
  resourceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resourceInfo: {
    flex: 1,
    marginLeft: 12,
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
    height: 32,
  },
});
