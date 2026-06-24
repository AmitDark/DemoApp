import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Text, Button, TextInput, Checkbox, Card, Divider } from 'react-native-paper';
import { useForm, FormProvider } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { FormInput } from '../components/FormInput';
import { spacing } from '../app/theme';
import { useAppDispatch, useAppSelector } from '../hooks/store';
import { login } from '../redux/slices/authSlice';

const loginSchema = yup.object({
  username: yup.string().required('Username is required'),
  password: yup.string().required('Password is required'),
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    padding: spacing.lg,
    justifyContent: 'center',
    minHeight: '100%',
  },
  logoSection: {
    marginBottom: spacing.xl,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#0066CC',
    marginBottom: spacing.md,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: spacing.lg,
  },
  credentialsCard: {
    marginBottom: spacing.lg,
    backgroundColor: '#F5F5F5',
  },
  credentialText: {
    marginBottom: spacing.sm,
    fontSize: 12,
  },
  formSection: {
    marginBottom: spacing.lg,
  },
  inputGroup: {
    marginBottom: spacing.md,
  },
  rememberMeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  rememberMeText: {
    marginLeft: 0,
    fontSize: 14,
  },
  button: {
    marginVertical: spacing.sm,
  },
  forgotPasswordButton: {
    marginBottom: spacing.lg,
  },
  errorText: {
    color: '#D32F2F',
    marginBottom: spacing.md,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export function LoginScreen() {
  const dispatch = useAppDispatch();
  const { isLoading, error } = useAppSelector((state) => state.auth);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const form = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  const onSubmit = async (data: any) => {
    const result = await dispatch(login(data));
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.logoSection}>
          <Text style={styles.title}>ProcureFlow</Text>
          <Text style={styles.subtitle}>Enterprise Procurement Platform</Text>
        </View>

        <Card style={styles.credentialsCard}>
          <Card.Content>
            <Text style={{ fontWeight: 'bold', marginBottom: spacing.sm }}>Demo Credentials</Text>
            <Divider style={{ marginBottom: spacing.sm }} />
            <Text style={styles.credentialText}>Employee: employee / employee123</Text>
            <Text style={styles.credentialText}>Manager: manager / manager123</Text>
            <Text style={styles.credentialText}>Admin: admin / admin123</Text>
          </Card.Content>
        </Card>

        <FormProvider {...form}>
          <View style={styles.formSection}>
            <View style={styles.inputGroup}>
              <FormInput<any> name="username" label="Username" placeholder="Enter username" />
            </View>

            <View style={styles.inputGroup}>
              <FormInput<any>
                name="password"
                label="Password"
                placeholder="Enter password"
                secureTextEntry={!showPassword}
              />
              <View style={styles.rememberMeRow}>
                <Checkbox
                  status={showPassword ? 'checked' : 'unchecked'}
                  onPress={() => setShowPassword(!showPassword)}
                />
                <Text style={styles.rememberMeText}>Show Password</Text>
              </View>
            </View>

            <View style={styles.rememberMeRow}>
              <Checkbox
                status={rememberMe ? 'checked' : 'unchecked'}
                onPress={() => setRememberMe(!rememberMe)}
              />
              <Text style={styles.rememberMeText}>Remember me</Text>
            </View>

            {error && <Text style={styles.errorText}>{error}</Text>}

            <Button
              mode="contained"
              onPress={form.handleSubmit(onSubmit)}
              loading={isLoading}
              disabled={isLoading}
              style={styles.button}
            >
              Login
            </Button>

            <Button mode="text" style={styles.forgotPasswordButton}>
              Forgot Password?
            </Button>
          </View>
        </FormProvider>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
