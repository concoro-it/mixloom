import { Link, router } from 'expo-router';
import { AuthField, AuthPrimaryButton, AuthScreen, InlineTextLink, SocialButtons } from '@/components/auth-ui';

export default function LoginScreen() {
  return (
    <AuthScreen
      title="Welcome Back"
      subtitle="Shake where you left off. Your tasting profile is waiting."
      rightActionLabel="Register"
      rightActionHref="/(auth)/register"
      footer={<InlineTextLink prefix="No account?" href="/(auth)/register" linkLabel="Create one" />}
    >
      <AuthField label="Email Address" placeholder="you@mixloom.com" keyboardType="email-address" autoCapitalize="none" />
      <AuthField label="Password" placeholder="••••••••" secureTextEntry />

      <Link href="/(auth)/forgot-password" style={{ color: '#aaaaaa', fontFamily: 'monospace', fontSize: 11, textDecorationLine: 'underline' }}>
        Forgot password?
      </Link>

      <AuthPrimaryButton label="Sign In" onPress={() => router.replace('/(tabs)')} />

      <SocialButtons
        onApplePress={() => {}}
        onGooglePress={() => {}}
      />
    </AuthScreen>
  );
}
