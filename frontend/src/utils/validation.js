export const validateLogin = (username, password) => {
  const errors = {};

  // Match backend validation
  if (!username || username.trim().length === 0) {
    errors.username = "Username is required";
  } else if (username.trim().length < 3) {
    errors.username = "Username too short";
  }

  if (!password || password.length === 0) {
    errors.password = "Password is required";
  } else if (password.length < 3) {
    errors.password = "Password too short";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
