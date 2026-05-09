// LocalStorage service para manejar datos localmente sin Supabase

const USERS_KEY = 'finanzas_users';
const TRANSACTIONS_KEY = 'finanzas_transactions';
const CURRENT_USER_KEY = 'finanzas_current_user';

// Obtener todos los usuarios registrados
export const getUsers = () => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

// Registrar un nuevo usuario
export const registerUser = (email, password) => {
  const users = getUsers();
  const userExists = users.some(u => u.email === email);
  
  if (userExists) {
    throw new Error('El email ya está registrado');
  }
  
  const newUser = {
    id: Date.now().toString(),
    email,
    password, // En producción, esto debería estar hasheado
  };
  
  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return newUser;
};

// Verificar login
export const loginUser = (email, password) => {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    throw new Error('Email o contraseña incorrectos');
  }
  
  // Guardar usuario actual
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  return user;
};

// Obtener usuario actual
export const getCurrentUser = () => {
  const user = localStorage.getItem(CURRENT_USER_KEY);
  return user ? JSON.parse(user) : null;
};

// Cerrar sesión
export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

// Obtener transacciones del usuario actual
export const getTransactions = (userId) => {
  const allTransactions = localStorage.getItem(TRANSACTIONS_KEY);
  const transactions = allTransactions ? JSON.parse(allTransactions) : [];
  return transactions.filter(t => t.user_id === userId);
};

// Agregar una transacción
export const addTransaction = (userId, transaction) => {
  const allTransactions = localStorage.getItem(TRANSACTIONS_KEY);
  const transactions = allTransactions ? JSON.parse(allTransactions) : [];
  
  const newTransaction = {
    id: Date.now().toString(),
    user_id: userId,
    ...transaction,
  };
  
  transactions.push(newTransaction);
  localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
  return newTransaction;
};

// Eliminar una transacción
export const deleteTransaction = (transactionId) => {
  const allTransactions = localStorage.getItem(TRANSACTIONS_KEY);
  const transactions = allTransactions ? JSON.parse(allTransactions) : [];
  
  const filtered = transactions.filter(t => t.id !== transactionId);
  localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(filtered));
};

// Limpiar todos los datos (para desarrollo)
export const clearAllData = () => {
  localStorage.removeItem(USERS_KEY);
  localStorage.removeItem(TRANSACTIONS_KEY);
  localStorage.removeItem(CURRENT_USER_KEY);
};
