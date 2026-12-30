import { StatusBar } from "expo-status-bar";
import { Alert, View, StyleSheet } from "react-native";

import SessionCard from "./src/components/SessionCard";
import { sessions } from "./src/data/sessions";

export default function App() {
  return (
    <View style={styles.container}>
      <SessionCard
        session={sessions[0]}
        booked={true}
        onPress={() => Alert.alert("Session selected")}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
    paddingTop: 60,
    paddingHorizontal: 16,
  },
});