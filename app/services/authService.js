import api from './api';


// Users

export const login = async (email, password) => {
  try {
    const response = await api.post('user/login', { email, password });
    return response.data;
  } catch (error) {
    console.error('Error logging in:', error);
    throw error;
  }
};


// Signup
export const signup = async (user) => {
  try {
    const response = await api.post('user/signup', user);
    return response.data;
  } catch (error) {
    console.error('Error signing up:', error);
    throw error;
  }
};


