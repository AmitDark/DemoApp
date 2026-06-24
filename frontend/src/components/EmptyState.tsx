import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { spacing } from '../app/theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  title: {
    marginTop: spacing.md,
    fontWeight: '600',
  },
  description: {
    marginTop: spacing.sm,
    textAlign: 'center',
    color: '#666',
  },
  button: {
    marginTop: spacing.lg,
  },
});

interface EmptyStateProps {
  icon?: string;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title} variant="headlineSmall">
        {title}
      </Text>
      {description && <Text style={styles.description}>{description}</Text>}
      {actionLabel && onAction && (
        <Button style={styles.button} mode="contained" onPress={onAction}>
          {actionLabel}
        </Button>
      )}
    </View>
  );
}
