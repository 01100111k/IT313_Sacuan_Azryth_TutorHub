
import { useCallback, useMemo } from "react";

import {
  ActivityIndicator,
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

import FilterChip from "@/components/FilterChip";
import SessionCard from "@/components/SessionCard";
import { useSessions } from "@/hooks/useSessions";
import { useFilterStore } from "@/store/useFilterStore";

import { filterSessions } from "@/utils/filterSessions";
import type { CategoryFilter } from "@/utils/filterSessions";
import type { TutorSession } from "@/types/tutoring";

import type {
  MainTabParamList,
  RootStackParamList,
} from "@/navigation/types";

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

function Separator() {
  return <View style={styles.separator} />;
}

export default function SessionsScreen({
  navigation,
}: Props) {
  const search = useFilterStore((state) => state.search);
  const category = useFilterStore((state) => state.category);
  const setSearch = useFilterStore((state) => state.setSearch);
  const setCategory = useFilterStore((state) => state.setCategory);
  const clear = useFilterStore((state) => state.clear);

  const hasFilter = search !== "" || category !== "All";

  const { sessions, isLoading, isRefetching, isError, refetch } =
    useSessions();

  const filteredSessions = useMemo(
    () => filterSessions(sessions, search, category),
    [sessions, search, category]
  );

  const openSession = useCallback(
    (sessionId: number) =>
      navigation.navigate("SessionDetails", { sessionId }),
    [navigation]
  );

  const renderSession = useCallback(
    ({ item }: { item: TutorSession }) => (
      <SessionCard
        session={item}
        booked={false}
        onPress={openSession}
      />
    ),
    [openSession]
  );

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
          <FilterChip
            key={item}
            label={item}
            selected={category === item}
            onPress={() => setCategory(item)}
          />
        ))}
      </View>

      <FlatList
        data={filteredSessions}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderSession}
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <Text style={styles.count}>
              {filteredSessions.length} sessions available
            </Text>

            {hasFilter && (
              <Pressable
                accessibilityRole="button"
                onPress={clear}
                hitSlop={12}
              >
                <Text style={styles.clearText}>Clear</Text>
              </Pressable>
            )}
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            {isLoading ? (
              <ActivityIndicator size="large" color="#172554" />
            ) : (
              <Text style={styles.emptyText}>
                {isError
                  ? "Could not load the sessions."
                  : "No sessions match your search."}
              </Text>
            )}
          </View>
        }
        ItemSeparatorComponent={Separator}
        refreshing={isRefetching}
        onRefresh={refetch}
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

  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  count: {
    fontSize: 14,
    fontWeight: "600",
    color: "#475569",
  },

  clearText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2563EB",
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
