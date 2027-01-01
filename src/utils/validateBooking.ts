export type BookingFormValues = {
  studentId: string;
  topic: string;
};

export type BookingFormErrors = Partial<
  Record<keyof BookingFormValues, string>
>;

export function validateBooking({
  studentId,
  topic,
}: BookingFormValues): BookingFormErrors {
  const errors: BookingFormErrors = {};

  if (!/^\d{10}$/.test(studentId.trim())) {
    errors.studentId = "A student ID has exactly 10 digits.";
  }

  if (topic.trim().length < 5) {
    errors.topic = "Describe the topic in at least 5 characters.";
  }

  return errors;
}
