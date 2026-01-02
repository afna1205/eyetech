export interface User {
  id: string;
  email: string;
  name: string;
  role: 'optometrist' | 'patient' | 'admin';
}

const STORAGE_KEY = 'eyescan_user';

export const mockLogin = async (email: string, password: string): Promise<User | null> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Mock validation
  if (!email || !password) {
    throw new Error('Email and password are required');
  }

  if (password.length < 6) {
    throw new Error('Password must be at least 6 characters');
  }

  // Create mock user
  const user: User = {
    id: 'user-' + Date.now(),
    email,
    name: email.split('@')[0],
    role: 'optometrist',
  };

  // Store in localStorage
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  
  return user;
};

export const mockSignup = async (email: string, password: string, name: string, role: 'patient' | 'optometrist' | 'admin' = 'patient'): Promise<User | null> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Mock validation
  if (!email || !password || !name) {
    throw new Error('All fields are required');
  }

  if (password.length < 6) {
    throw new Error('Password must be at least 6 characters');
  }

  // Create mock user
  const user: User = {
    id: 'user-' + Date.now(),
    email,
    name,
    role,
  };

  // Store in localStorage
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  
  return user;
};

export const mockLogout = () => {
  localStorage.removeItem(STORAGE_KEY);
};

export const getCurrentUser = (): User | null => {
  const userStr = localStorage.getItem(STORAGE_KEY);
  if (!userStr) return null;
  
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
};
