export const generateCompanyId = () => {
  const prefix = "CMP";
  const random = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}${random}`;
};