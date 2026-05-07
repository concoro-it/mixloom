import { Pressable, Text, View, ViewProps } from 'react-native';
import { colors, typography } from '@/theme/tokens';
import { ReactNode } from 'react';

export function Screen({ children, style, ...props }: ViewProps) {
  return (
    <View style={[{ flex: 1, backgroundColor: colors.base }, style]} {...props}>
      <View style={{ flex: 1, padding: 16 }}>{children}</View>
    </View>
  );
}

export function Card({ children, style, ...props }: ViewProps) {
  return (
    <View
      style={[
        {
          backgroundColor: colors.elevated,
          borderColor: colors.border,
          borderWidth: 1,
          borderRadius: 2,
          padding: 14,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return <Text style={[typography.section, { color: colors.textSecondary, marginBottom: 8 }]}>{children}</Text>;
}

export function PrimaryButton({
  label,
  onPress,
  disabled,
  active,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  active?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => ({
        opacity: pressed ? 0.8 : disabled ? 0.4 : 1,
        borderRadius: 2,
        borderWidth: 1,
        borderColor: active ? colors.gold : colors.border,
        backgroundColor: colors.chip,
        paddingVertical: 12,
        paddingHorizontal: 14,
      })}
    >
      <Text style={[typography.button, { color: active ? colors.gold : colors.textPrimary, textAlign: 'center' }]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function MonoStat({ label, value }: { label: string; value: string | number }) {
  return (
    <View style={{ gap: 4 }}>
      <Text style={[typography.section, { color: colors.textTertiary }]}>{label}</Text>
      <Text style={[typography.numeric, { color: colors.textPrimary, fontSize: 24 }]}>{value}</Text>
    </View>
  );
}
