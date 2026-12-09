const normalizeName = (name) => {
  return name.trim().replace(/\s+/g, " ");
};

const isValidEmail = function (email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const isValidPassword = (password) => password.length >= 8;

function registerUser(user, role = "user") {
  const name = normalizeName(user.name);
  const email = user.email.trim().toLowerCase();

  const validations = [
    name.length > 0,
    isValidEmail(email),
    isValidPassword(user.password),
  ];

  const isValid = validations.every(Boolean);

  if (!isValid) {
    return {
      success: false,
      message: "Invalid registration details.",
    };
  }

  return {
    success: true,
    message: "Registration details are valid.",
    user: {
      name,
      email,
      role,
    },
  };
}

const newUser = {
  name: "  Chibuikem   Ugwu ",
  email: "CHIBUIKEM@example.com",
  password: "securePass123",
};

console.log(registerUser(newUser));
