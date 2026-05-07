import { router } from 'expo-router';
import { AuthField, AuthPrimaryButton, AuthScreen, InlineTextLink } from '@/components/auth-ui';

export default function ForgotPasswordScreen() {
  return (
    <AuthScreen
      title="Reset Access"
      subtitle="Enter your email and we will send a secure reset link."
      rightActionLabel="Sign In"
      rightActionHref="/(auth)/login"
      footer={<InlineTextLink prefix="Remembered your password?" href="/(auth)/login" linkLabel="Back to sign in" />}
    >
      <AuthField label="Email Address" placeholder="you@mixloom.com" keyboardType="email-address" autoCapitalize="none" />
      <AuthPrimaryButton label="Send Reset Link" onPress={() => router.push('/(auth)/login')} />
    </AuthScreen>
  );
}
