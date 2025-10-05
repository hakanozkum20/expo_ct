import { Redirect } from 'expo-router';

export default function Index() {
  // Ana sayfaya yönlendir, AuthProvider içinde kontrol edilecek
  return <Redirect href="/(tabs)" />;
}

