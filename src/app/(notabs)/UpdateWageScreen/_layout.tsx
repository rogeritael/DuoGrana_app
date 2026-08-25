import { Stack } from 'expo-router';

export default function ExpenseScreenLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
  );
}
