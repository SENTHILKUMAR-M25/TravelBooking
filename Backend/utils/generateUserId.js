export const generateUserId = () => {
  const prefix = "USR";
  const random = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}${random}`;
};