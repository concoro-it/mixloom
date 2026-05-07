import { Tabs } from 'expo-router';
import { House, MagnifyingGlass, Plus, Path, UserCircle } from 'phosphor-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { View } from 'react-native';
import { colors } from '@/theme/tokens';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.gold,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarStyle: {
          backgroundColor: 'transparent',
          borderTopWidth: 0,
          position: 'absolute',
          elevation: 0,
          height: 72,
        },
        tabBarBackground: () => (
          <LinearGradient
            colors={['transparent', colors.base, colors.base]}
            style={{ flex: 1 }}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
          />
        ),
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color, size }) => <House color={color} size={size} weight="regular" /> }} />
      <Tabs.Screen name="my-bar" options={{ title: 'My Bar', tabBarIcon: ({ color, size }) => <MagnifyingGlass color={color} size={size} weight="regular" /> }} />
      <Tabs.Screen
        name="checkin"
        options={{
          title: 'Check-in',
          tabBarIcon: () => (
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                borderWidth: 1,
                borderColor: colors.border,
                backgroundColor: colors.gold,
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: -16,
              }}
            >
              <Plus size={18} color={colors.base} weight="regular" />
            </View>
          ),
        }}
      />
      <Tabs.Screen name="journey" options={{ title: 'Journey', tabBarIcon: ({ color, size }) => <Path color={color} size={size} weight="regular" /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ color, size }) => <UserCircle color={color} size={size} weight="regular" /> }} />
    </Tabs>
  );
}
