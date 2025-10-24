export const getUsers = () => JSON.parse(localStorage.getItem("users")) || [];

export const saveUsers = (users) =>
  localStorage.setItem("users", JSON.stringify(users));

export const deleteUser = (id) => {
  const users = getUsers().filter((u) => u.id !== id);
  saveUsers(users);
};
