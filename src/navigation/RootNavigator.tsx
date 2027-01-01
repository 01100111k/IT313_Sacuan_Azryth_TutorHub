
import { Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import TabNavigator from "@/navigation/TabNavigator";
import SessionDetailsScreen from "@/screens/SessionDetailsScreen";
import BookSessionScreen from "@/screens/BookSessionScreen";

import type { RootStackParamList } from "@/navigation/types";
import { sessions } from "@/data/sessions";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="MainTabs"
        screenOptions={{
          headerStyle: {
            backgroundColor: "#172554",
          },
          headerTintColor: "#FFFFFF",
          headerTitleStyle: {
            fontWeight: "bold",
          },
          contentStyle: {
            backgroundColor: "#F5F7FB",
          },
        }}
      >
        <Stack.Screen
          name="MainTabs"
          component={TabNavigator}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="SessionDetails"
          component={SessionDetailsScreen}
          options={({ route }) => ({
            title:
              sessions.find(
                (item) =>
                  item.id === route.params.sessionId
              )?.subject ?? "Session Details",
          })}
        />

        <Stack.Screen
          name="BookSession"
          component={BookSessionScreen}
          options={({ route, navigation }) => {
            const subject = sessions.find(
              (item) => item.id === route.params.sessionId
            )?.subject;

            return {
              presentation: "modal",
              title: subject ? `Book ${subject}` : "Book Session",
              headerLeft: () => (
                <Pressable
                  onPress={() => navigation.goBack()}
                  accessibilityRole="button"
                  accessibilityLabel="Close"
                  hitSlop={12}
                  style={{ marginRight: 16 }}
                >
                  <Ionicons name="close" size={24} color="#FFFFFF" />
                </Pressable>
              ),
            };
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
