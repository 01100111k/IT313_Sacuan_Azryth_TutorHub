import { NavigationContainer } from "@react-navigation/native";

import { useAuth } from "@/context/AuthContext";
import { useStoresReady } from "@/hooks/useStoresReady";
import AppStack from "@/navigation/AppStack";
import AuthStack from "@/navigation/AuthStack";
import SplashScreen from "@/screens/SplashScreen";

// The session alone decides what shows, so no screen has to navigate
// between the Auth stack and the App stack.
export default function RootNavigator() {
  const { session, loading } = useAuth();
  const storesReady = useStoresReady();

  if (loading || !storesReady) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      {session ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
}
