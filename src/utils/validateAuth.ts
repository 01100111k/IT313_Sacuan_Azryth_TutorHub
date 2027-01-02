export type LoginValues = {
  email: string;
  password: string;
};

export type RegisterValues = LoginValues & {
  confirmPassword: string;
};

export type AuthFormErrors = Partial<Record<keyof RegisterValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin({
  email,
  password,
}: LoginValues): AuthFormErrors {
  const errors: AuthFormErrors = {};

  if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (password.length < 6) {
    errors.password = "A password has at least 6 characters.";
  }

  return errors;
}

export function validateRegister(values: RegisterValues): AuthFormErrors {
  const errors = validateLogin(values);

  if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "The passwords do not match.";
  }

  return errors;
}
