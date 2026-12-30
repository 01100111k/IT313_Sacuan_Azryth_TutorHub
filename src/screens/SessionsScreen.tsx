
import { useState } from "react";

import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import type { CompositeScreenProps } from "@react-navigation/native";
import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import SessionCard from "../components/SessionCard";
import { sessions } from "../data/sessions";

import { filterSessions } from "../utils/filterSessions";
import type { CategoryFilter } from "../utils/filterSessions";

import type {
  MainTabParamList,
  RootStackParamList,
} from "../navigation/types";

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, "Sessions">,
  NativeStackScreenProps<RootStackParamList>
>;

const categories: CategoryFilter[] = [
  "All",
  "Programming",
  "Math",
  "Science",
  "Languages",
  "Business",
];

export default function SessionsScreen({
  navigation,
}: Props) {
  const [search, setSearch] = useState("");

  const [category, setCategory] =
    useState<CategoryFilter>("All");

  const [refreshing, setRefreshing] = useState(false);

  const filteredSessions = filterSessions(
    sessions,
    search,
    category
  );

  function handleRefresh() {
    setRefreshing(true);

    setTimeout(() => {
      setRefreshing(false);
    }, 500);
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>TutorHub</Text>

        <Text style={styles.subtitle}>
          Campus Peer Tutoring
        </Text>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Search subject or tutor..."
        placeholderTextColor="#94A3B8"
        value={search}
        onChangeText={setSearch}
        autoCapitalize="none"
      />

      <View style={styles.categories}>
        {categories.map((item) => (
          <Pressable
            key={item}
            onPress={() => setCategory(item)}
            style={[
              styles.chip,
              category === item && styles.activeChip,
            ]}
          >
            <Text
              style={[
                styles.chipText,
                category === item &&
                  styles.activeChipText,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={filteredSessions}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <SessionCard
            session={item}
            booked={false}
            onPress={() =>
              navigation.navigate("SessionDetails", {
                sessionId: item.id,
              })
            }
          />
        )}
        ListHeaderComponent={
          <Text style={styles.count}>
            {filteredSessions.length} sessions available
          </Text>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No sessions match your search.
            </Text>
          </View>
        }
        ItemSeparatorComponent={() => (
          <View style={styles.separator} />
        )}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
    paddingTop: 50,
    paddingHorizontal: 16,
  },

  header: {
    backgroundColor: "#172554",
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  subtitle: {
    fontSize: 14,
    color: "#CBD5E1",
    marginTop: 4,
  },

  searchInput: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    color: "#172554",
    marginBottom: 12,
  },

  categories: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 16,
  },

  chip: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },

  activeChip: {
    backgroundColor: "#2563EB",
    borderColor: "#2563EB",
  },

  chipText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#475569",
  },

  activeChipText: {
    color: "#FFFFFF",
  },

  count: {
    fontSize: 14,
    fontWeight: "600",
    color: "#475569",
    marginBottom: 12,
  },

  separator: {
    height: 12,
  },

  listContent: {
    flexGrow: 1,
    paddingBottom: 24,
  },

  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },

  emptyText: {
    fontSize: 15,
    color: "#64748B",
    textAlign: "center",
  },
});
