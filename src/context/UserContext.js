// src/context/UserContext.js
import React, { createContext, useContext, useState, useEffect } from "react";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  // Lista de usuarios
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("users");
    if (saved) return JSON.parse(saved);

    // Usuario administrador inicial
    const defaultAdmin = [
      {
        id: 1,
        name: "Administrador",
        email: "admin@admin.com",
        password: "admin",
        role: "admin",
      },
    ];
    localStorage.setItem("users", JSON.stringify(defaultAdmin));
    return defaultAdmin;
  });

  // Usuario actualmente logueado
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("currentUser");
    return saved ? JSON.parse(saved) : null;
  });

  // Guardar cambios en localStorage
  useEffect(() => localStorage.setItem("users", JSON.stringify(users)), [users]);
  useEffect(() => localStorage.setItem("currentUser", JSON.stringify(user)), [user]);

  // Registro
  const register = (newUser) => {
    const exists = users.some((u) => u.email === newUser.email);
    if (exists) return false;

    const userWithRole = { ...newUser, role: "user", id: Date.now() };
    setUsers((prev) => [...prev, userWithRole]);
    setUser(userWithRole);
    return true;
  };

  // Login
  const login = (email, password) => {
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) return false;
    setUser(found);
    return true;
  };

  // Logout
  const logout = () => setUser(null);

  // Editar usuario
  const editUser = (id, updatedData) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, ...updatedData } : u))
    );
    if (user?.id === id) setUser((prev) => ({ ...prev, ...updatedData }));
  };

  // Eliminar usuario
  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    if (user?.id === id) setUser(null);
  };

  return (
    <UserContext.Provider value={{ users, user, register, login, logout, editUser, deleteUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
