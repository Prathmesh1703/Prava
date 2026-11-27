import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { Card } from './Card';
import { typography } from '../theme/typography';
import { radius, spacing } from '../theme/spacing';
import { localDateString } from '../db/dateUtils';

interface WeightUpdateStatusCardProps {
  lastWeightDate?: string;
  onUpdatePress: () => void;
}

export const WeightUpdateStatusCard: React.FC<WeightUpdateStatusCardProps> = ({
  lastWeightDate,
  onUpdatePress,
}) => {
  const { colors } = useTheme();
  const daysSince = lastWeightDate
    ? Math.max(0, Math.floor((new Date(`${localDateString()}T00:00:00`).getTime() - new Date(`${lastWeightDate}T00:00:00`).getTime()) / 86400000))
    : null;
  const isDue = daysSince === null || daysSince > 0;

  return (
    <Card elevated style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={[typography.captionBold, { color: colors.textSecondary, textTransform: 'uppercase', letterSpacing: 0.8 }]}>Body Weight</Text>
        {isDue && (
          <View style={[styles.dueBadge, { backgroundColor: colors.warningLight }]}>
            <Text style={[typography.captionBold, { color: colors.warning }]}>Update due</Text>
          </View>
        )}
      </View>
      <View style={styles.contentRow}>
        <View style={styles.textContainer}>
          <Text style={[typography.headline, { color: colors.text }]}>
            {daysSince === null ? 'No weight logged yet' : daysSince === 0 ? 'Weight updated today' : `Last updated ${daysSince} ${daysSince === 1 ? 'day' : 'days'} ago`}
          </Text>
          <Text style={[typography.callout, { color: colors.textSecondary, marginTop: 2 }]}>
            {isDue ? 'Log your latest weight' : 'Your weight is up to date'}
          </Text>
        </View>
        <TouchableOpacity style={[styles.updateButton, { backgroundColor: isDue ? colors.accent : colors.cardMuted }]} onPress={onUpdatePress} activeOpacity={0.8}>
          <Ionicons name="scale-outline" size={20} color={isDue ? '#FFFFFF' : colors.accent} />
        </TouchableOpacity>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: { marginVertical: spacing.xs },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  dueBadge: { paddingHorizontal: spacing.sm, paddingVertical: 3, borderRadius: radius.full },
  contentRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  textContainer: { flex: 1, paddingRight: spacing.md },
  updateButton: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
});
