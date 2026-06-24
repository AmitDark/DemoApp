import React, { useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Text, Button, Appbar } from 'react-native-paper';
import { useAppDispatch, useAppSelector } from '../../hooks/store';
import { fetchDashboardStats } from '../../redux/slices/dashboardSlice';
import { LoadingState } from '../../components/LoadingState';
import { logout } from '../../redux/slices/authSlice';
import { spacing } from '../../app/theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  appbar: {
    backgroundColor: '#0066CC',
  },
  scrollContent: {
    padding: spacing.lg,
  },
  header: {
    marginBottom: spacing.lg,
    color: '#0066CC',
  },
  card: {
    marginBottom: spacing.md,
  },
  cardContent: {
    alignItems: 'center',
  },
  stat: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0066CC',
    marginBottom: spacing.sm,
  },
  logoutButton: {
    marginTop: spacing.lg,
  },
});

export function DashboardScreen() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { stats, isLoading } = useAppSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchDashboardStats());
  }, [dispatch]);

  if (isLoading) {
    return <LoadingState message="Loading dashboard..." />;
  }

  return (
    <View style={styles.container}>
      <Appbar style={styles.appbar}>
        <Appbar.Content title={`Welcome, ${user?.firstName}!`} subtitle={`Role: ${user?.role}`} />
      </Appbar>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text variant="headlineMedium" style={styles.header}>
          Dashboard
        </Text>

        <Card style={styles.card}>
          <Card.Content style={styles.cardContent}>
            <Text>Open Requisitions</Text>
            <Text style={styles.stat}>{stats?.openRequests || 0}</Text>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content style={styles.cardContent}>
            <Text>Pending Approvals</Text>
            <Text style={styles.stat}>{stats?.pendingApprovals || 0}</Text>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content style={styles.cardContent}>
            <Text>Purchase Orders</Text>
            <Text style={styles.stat}>{stats?.purchaseOrders || 0}</Text>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content style={styles.cardContent}>
            <Text>Active Suppliers</Text>
            <Text style={styles.stat}>{stats?.suppliers || 0}</Text>
          </Card.Content>
        </Card>

        <Button
          mode="contained"
          onPress={() => dispatch(logout())}
          style={styles.logoutButton}
        >
          Logout
        </Button>
      </ScrollView>
    </View>
  );
}
