
import { useCallback, useMemo } from "react";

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

import FilterChip from "@/components/FilterChip";
import SessionCard from "@/components/SessionCard";
import StatusView from "@/components/StatusView";
import { useBookings } from "@/hooks/useBookings";
import { useNearestFirst } from "@/hooks/useNearestFirst";
import { useSessions } from "@/hooks/useSessions";
import { useFilterStore } from "@/store/useFilterStore";

import { distanceM } from "@/utils/distance";
import { getBookedSessions } from "@/utils/getBookedSessions";
import { hasConflict } from "@/utils/hasConflict";
import { sortByDistance } from "@/utils/sortByDistance";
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

  const showError = isError && !isLoading;

  const { bookings } = useBookings();

  const bookedIds = useMemo(
    () => new Set(bookings.map((booking) => booking.session_id)),
    [bookings]
  );

  // Sessions the student has not booked, but that overlap one they have.
  const conflictIds = useMemo(() => {
    const bookedSessions = getBookedSessions(sessions, bookings);

    return new Set(
      sessions
        .filter(
          (session) =>
            !bookedIds.has(session.id) &&
            hasConflict(session, bookedSessions) !== null
        )
        .map((session) => session.id)
    );
  }, [sessions, bookings, bookedIds]);

  const {
    position,
    isPending: isLocating,
    toggle: toggleNearest,
  } = useNearestFirst();

  const visibleSessions = useMemo(() => {
    const filtered = filterSessions(sessions, search, category);

    return position ? sortByDistance(filtered, position) : filtered;
  }, [sessions, search, category, position]);

  const openSession = useCallback(
    (sessionId: number) =>
      navigation.navigate("SessionDetails", { sessionId }),
    [navigation]
  );

  const renderSession = useCallback(
    ({ item }: { item: TutorSession }) => (
      <SessionCard
        session={item}
        booked={bookedIds.has(item.id)}
        conflict={conflictIds.has(item.id)}
        distance={position ? distanceM(position, item) : undefined}
        onPress={openSession}
      />
    ),
    [bookedIds, conflictIds, openSession, position]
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
        data={visibleSessions}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderSession}
        ListHeaderComponent={
          <>
            {showError && (
              <StatusView
                message="Could not load the sessions. Check your connection."
                onRetry={refetch}
              />
            )}

            <View style={styles.listHeader}>
              <Text style={styles.count}>
                {visibleSessions.length} sessions available
              </Text>

              <FilterChip
                label={isLocating ? "Locating..." : "Nearest first"}
                selected={position !== null}
                onPress={toggleNearest}
              />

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
          </>
        }
        ListEmptyComponent={
          isLoading ? (
            <StatusView loading message="Loading sessions..." />
          ) : showError ? undefined : (
            <StatusView message="No sessions match your search." />
          )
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
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },

  count: {
    flex: 1,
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
});
