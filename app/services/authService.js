import api from './api';


// Employees


export const getEmployees = async () => {
  try {
    const response = await api.get('emp/employees', 
      {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    }
    );
    return response.data;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
};

export const addEmployee = async (employee) => {
  try {
    const response = await api.post('emp/employees', employee);
    return response.data;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
};

export const getEmployeeById = async (employeeId) => {
  try {
    const response = await api.get('emp/employees/' + employeeId);
    return response.data;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
};

// Update employee
export const updateEmployee = async (employeeId, employee) => {
  try {
    const response = await api.put('emp/employees/' + employeeId, employee);
    return response.data;
  } catch (error) {
    console.error('Error updating employee:', error);
    throw error;
  }
};


// Delete employee
export const deleteEmployee = async (employeeId) => {
  try {
    const response = await api.delete('emp/employees?eid=' + employeeId);
    return response.data;
  } catch (error) {
    console.error('Error deleting employee:', error);
    throw error;
  }
};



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





//Fetch weather
// export const login = async (city) => {
//   try {
//     const response = await api.get('?q=' + city + '&appid=72039a681bf1c2fffd58da68ce130c5f');
//     return response.data;
//   } catch (error) {
//     console.error('Error fetching weather:', error);
//     throw error;
//   }
// };