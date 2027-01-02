import { useCallback, useMemo } from "react";
import { FlatList, StyleSheet, View } from "react-native";

import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import type { CompositeScreenProps } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import SessionCard from "@/components/SessionCard";
import StatusView from "@/components/StatusView";
import { useBookings } from "@/hooks/useBookings";
import { useSessions } from "@/hooks/useSessions";
import type {
  MainTabParamList,
  RootStackParamList,
} from "@/navigation/types";
import type { Booking, TutorSession } from "@/types/tutoring";

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, "MyBookings">,
  NativeStackScreenProps<RootStackParamList>
>;

type BookedSession = {
  booking: Booking;
  session: TutorSession;
};

function Separator() {
  return <View style={styles.separator} />;
}

export default function MyBookingsScreen({ navigation }: Props) {
  const sessionsQuery = useSessions();
  const bookingsQuery = useBookings();

  const { sessions } = sessionsQuery;
  const { bookings } = bookingsQuery;

  const bookedSessions = useMemo(
    () =>
      bookings.flatMap((booking): BookedSession[] => {
        const session = sessions.find(
          (item) => item.id === booking.session_id
        );

        return session ? [{ booking, session }] : [];
      }),
    [bookings, sessions]
  );

  const openSession = useCallback(
    (sessionId: number) =>
      navigation.navigate("SessionDetails", { sessionId }),
    [navigation]
  );

  const renderItem = useCallback(
    ({ item }: { item: BookedSession }) => (
      <SessionCard
        session={item.session}
        booked
        checkedIn={item.booking.checked_in}
        onPress={openSession}
      />
    ),
    [openSession]
  );

  const isLoading = sessionsQuery.isLoading || bookingsQuery.isLoading;
  const isError = sessionsQuery.isError || bookingsQuery.isError;

  function refetchAll() {
    sessionsQuery.refetch();
    bookingsQuery.refetch();
  }

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.content}
      data={bookedSessions}
      keyExtractor={(item) => item.booking.id.toString()}
      renderItem={renderItem}
      ItemSeparatorComponent={Separator}
      refreshing={
        sessionsQuery.isRefetching || bookingsQuery.isRefetching
      }
      onRefresh={refetchAll}
      ListHeaderComponent={
        isError && !isLoading ? (
          <StatusView
            message="Could not load your bookings. Check your connection."
            onRetry={refetchAll}
          />
        ) : undefined
      }
      ListEmptyComponent={
        isLoading ? (
          <StatusView loading message="Loading your bookings..." />
        ) : isError ? undefined : (
          <StatusView message="No bookings yet. Open a session to book it." />
        )
      }
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },

  content: {
    flexGrow: 1,
    padding: 16,
  },

  separator: {
    height: 12,
  },
});
