import { ActivityIndicator, Image, StyleSheet, View } from "react-native";

// Looks like the native splash screen, so the change between them is smooth.
export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/splash-icon.png")}
        style={styles.logo}
        accessibilityLabel="TutorHub is loading"
      />
      <ActivityIndicator
        color="#FFFFFF"
        size="large"
        style={styles.spinner}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#172554",
  },

  logo: {
    width: 200,
    height: 200,
  },

  spinner: {
    position: "absolute",
    bottom: 96,
  },
});
