import { router } from 'expo-router';
import { AuthField, AuthPrimaryButton, AuthScreen, InlineTextLink, SocialButtons } from '@/components/auth-ui';

export default function RegisterScreen() {
  return (
    <AuthScreen
      title="Join the Club"
      subtitle="Exclusivity served neat. Build your profile in less than a minute."
      rightActionLabel="Sign In"
      rightActionHref="/(auth)/login"
      footer={<InlineTextLink prefix="Already a member?" href="/(auth)/login" linkLabel="Sign in" />}
    >
      <AuthField label="Username" placeholder="your-handle" autoCapitalize="none" />
      <AuthField label="Email Address" placeholder="you@mixloom.com" keyboardType="email-address" autoCapitalize="none" />
      <AuthField label="Password" placeholder="••••••••" secureTextEntry />
      <AuthField label="Confirm Password" placeholder="••••••••" secureTextEntry />

      <AuthPrimaryButton label="Create Account" onPress={() => router.push('/(auth)/palate-quiz')} />

      <SocialButtons
        appleLabel="Continue with Apple"
        googleLabel="Continue with Google"
        onApplePress={() => {}}
        onGooglePress={() => {}}
      />
    </AuthScreen>
  );
}
