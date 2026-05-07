import { Link, Href } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { ReactNode } from 'react';
import {
  Pressable,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppleLogo, GoogleLogo } from 'phosphor-react-native';
import { colors } from '@/theme/tokens';

type AuthScreenProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
  rightActionLabel?: string;
  rightActionHref?: Href;
};

export function AuthScreen({
  title,
  subtitle,
  children,
  footer,
  rightActionLabel,
  rightActionHref,
}: AuthScreenProps) {
  return (
    <View style={styles.root}>
      <LinearGradient
        colors={['#24201a', '#111111', '#0c0c0c']}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <View pointerEvents="none" style={styles.orb} />
      <View pointerEvents="none" style={styles.ring} />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <View style={styles.header}>
          <Text style={styles.brand}>Mixloom</Text>
          {rightActionLabel && rightActionHref ? (
            <Link href={rightActionHref} style={styles.topAction}>
              {rightActionLabel}
            </Link>
          ) : null}
        </View>
      </SafeAreaView>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>

        <View style={styles.panel}>{children}</View>

        {footer ? <View style={styles.footer}>{footer}</View> : null}
      </ScrollView>
    </View>
  );
}

export function AuthField(props: TextInputProps & { label: string }) {
  const { label, style, ...inputProps } = props;
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        placeholderTextColor={colors.textTertiary}
        style={[styles.fieldInput, style as StyleProp<TextStyle>]}
        {...inputProps}
      />
    </View>
  );
}

export function AuthPrimaryButton({
  label,
  onPress,
  style,
}: {
  label: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.primaryButton, style, pressed && styles.pressed]}>
      <Text style={styles.primaryButtonText}>{label}</Text>
    </Pressable>
  );
}

export function SocialButtons({
  appleLabel = 'Sign in with Apple',
  googleLabel = 'Sign in with Google',
  onApplePress,
  onGooglePress,
}: {
  appleLabel?: string;
  googleLabel?: string;
  onApplePress: () => void;
  onGooglePress: () => void;
}) {
  return (
    <View style={styles.socialWrap}>
      <SocialButton label={appleLabel} icon={<AppleLogo color={colors.textPrimary} size={17} />} onPress={onApplePress} />
      <SocialButton label={googleLabel} icon={<GoogleLogo color={colors.textPrimary} size={17} />} onPress={onGooglePress} />
    </View>
  );
}

function SocialButton({ label, icon, onPress }: { label: string; icon: ReactNode; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.socialButton, pressed && styles.pressed]}>
      {icon}
      <Text style={styles.socialText}>{label}</Text>
    </Pressable>
  );
}

export function InlineTextLink({
  prefix,
  href,
  linkLabel,
}: {
  prefix: string;
  href: Href;
  linkLabel: string;
}) {
  return (
    <Text style={styles.inlineText}>
      {prefix}{' '}
      <Link href={href} style={styles.inlineLink}>
        {linkLabel}
      </Link>
    </Text>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0c0c0c',
  },
  safeArea: {
    zIndex: 3,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 2,
    paddingBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: {
    color: '#f7f5ef',
    fontFamily: 'serif',
    letterSpacing: 1.2,
    fontSize: 14,
  },
  topAction: {
    color: colors.textSecondary,
    fontFamily: 'monospace',
    fontSize: 10,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    textDecorationLine: 'underline',
    textDecorationColor: 'rgba(255,255,255,0.28)',
  },
  orb: {
    position: 'absolute',
    top: -90,
    right: -70,
    width: 240,
    height: 240,
    borderRadius: 200,
    backgroundColor: 'rgba(216, 170, 94, 0.11)',
  },
  ring: {
    position: 'absolute',
    top: 140,
    left: -100,
    width: 300,
    height: 300,
    borderRadius: 180,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 28,
  },
  title: {
    color: '#f7f5ef',
    fontSize: 36,
    lineHeight: 40,
    letterSpacing: -0.7,
    fontFamily: 'serif',
  },
  subtitle: {
    color: colors.textSecondary,
    marginTop: 7,
    marginBottom: 30,
    fontFamily: 'sans-serif',
    fontSize: 13,
  },
  panel: {
    backgroundColor: 'rgba(15, 15, 15, 0.82)',
    borderColor: 'rgba(255,255,255,0.09)',
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    gap: 14,
  },
  fieldWrap: {
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.09)',
  },
  fieldLabel: {
    color: colors.textTertiary,
    fontFamily: 'monospace',
    fontSize: 10,
    letterSpacing: 1.9,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  fieldInput: {
    color: '#fcfaf4',
    fontFamily: 'monospace',
    fontSize: 17,
    letterSpacing: -0.2,
    paddingVertical: 2,
  },
  primaryButton: {
    marginTop: 2,
    borderRadius: 12,
    backgroundColor: '#f2ede2',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.2)',
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#1f1c17',
    fontFamily: 'monospace',
    fontSize: 11,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    fontWeight: '700',
  },
  socialWrap: {
    gap: 10,
    marginTop: 2,
  },
  socialButton: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    backgroundColor: 'rgba(255,255,255,0.03)',
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  socialText: {
    color: colors.textPrimary,
    fontFamily: 'monospace',
    fontSize: 11,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
  footer: {
    marginTop: 16,
    alignItems: 'center',
  },
  inlineText: {
    color: colors.textSecondary,
    fontFamily: 'sans-serif',
    fontSize: 13,
    textAlign: 'center',
  },
  inlineLink: {
    color: '#f7f5ef',
    textDecorationLine: 'underline',
  },
  pressed: {
    opacity: 0.84,
    transform: [{ scale: 0.995 }],
  },
});
