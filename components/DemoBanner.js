import { StyleSheet, Text, View } from 'react-native';

import { COLORS } from '../data/mockData';

/**
 * Banner shown at the top of every screen of the public demo.
 *
 * Flora - H looks like a medical app, so the demo has to say what it is: a
 * hackathon prototype filled with invented data, not a product anyone should
 * act on.
 */
export default function DemoBanner() {
  return (
    <View style={styles.banner}>
      <Text style={styles.text}>
        Hackathon prototype · fictional data · not a medical device
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: COLORS.text,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  text: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
});
