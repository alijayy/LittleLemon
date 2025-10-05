export const validateEmail = (email) => {
  // Regex sederhana: karakter@domain.tld
  const simpleEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return email.match(simpleEmailRegex);
};
