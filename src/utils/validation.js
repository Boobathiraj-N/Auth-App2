export const validateEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const validateRegister = (data) => {
  const errors = {};

  if (!data.username || data.username.length < 3)
    errors.username = "Min 3 chars";

  if (!validateEmail(data.email))
    errors.email = "Invalid email";

  if (!data.password || data.password.length < 6)
    errors.password = "Min 6 chars";

  if (!data.fullName || data.fullName.length < 2)
    errors.fullName = "Min 2 chars";

  return errors;
};