import React from 'react';
import { View, ViewStyle } from 'react-native';
import { Chip } from 'react-native-paper';
import { colors } from '../app/theme';

type Status = 'Draft' | 'Submitted' | 'Approved' | 'Rejected' | 'Pending' | 'Completed' | 'Paid' | 'Received' | 'Good' | 'Damaged' | 'Sent';

const statusColorMap: Record<Status, { backgroundColor: string; textColor: string }> = {
  Draft: { backgroundColor: '#E0E0E0', textColor: '#424242' },
  Submitted: { backgroundColor: '#E3F2FD', textColor: '#0066CC' },
  Approved: { backgroundColor: '#E8F5E9', textColor: '#388E3C' },
  Rejected: { backgroundColor: '#FFEBEE', textColor: '#D32F2F' },
  Pending: { backgroundColor: '#FFF3E0', textColor: '#F57C00' },
  Completed: { backgroundColor: '#E8F5E9', textColor: '#388E3C' },
  Paid: { backgroundColor: '#E8F5E9', textColor: '#388E3C' },
  Received: { backgroundColor: '#E8F5E9', textColor: '#388E3C' },
  Good: { backgroundColor: '#E8F5E9', textColor: '#388E3C' },
  Damaged: { backgroundColor: '#FFEBEE', textColor: '#D32F2F' },
  Sent: { backgroundColor: '#E3F2FD', textColor: '#0066CC' },
};

interface StatusBadgeProps {
  status: Status;
  style?: ViewStyle;
}

export function StatusBadge({ status, style }: StatusBadgeProps) {
  const colorConfig = statusColorMap[status] || statusColorMap.Pending;

  return (
    <Chip
      style={[
        {
          backgroundColor: colorConfig.backgroundColor,
        },
        style,
      ]}
      textStyle={{ color: colorConfig.textColor }}
      label={status}
    />
  );
}
