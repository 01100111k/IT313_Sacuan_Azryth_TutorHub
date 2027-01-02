// Tests run without a phone, so replace the native storage with a fake one.
jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock")
);

// Icon fonts cannot load in tests, and no test depends on an icon.
jest.mock("@expo/vector-icons", () => ({ Ionicons: () => null }));
