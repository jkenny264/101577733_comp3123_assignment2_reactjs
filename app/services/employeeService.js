import api from './api';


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
        const response = await api.post('emp/employees/', employee, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error:', error.response?.data);
        throw error;
    }
};

export const getEmployeeById = async (employeeId) => {
    try {
        const response = await api.get('emp/employees/' + employeeId,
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

// Update employee
export const updateEmployee = async (employeeId, employee) => {
    try {
        const response = await api.put('emp/employees/' + employeeId, employee,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }
        );
        return response.data;
    } catch (error) {
        console.error('Error updating employee:', error);
        throw error;
    }
};


// Delete employee
export const deleteEmployee = async (employeeId) => {
    try {
        const response = await api.delete('emp/employees?eid=' + employeeId,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }

        );
    } catch (error) {
        console.error('Error deleting employee:', error);
        throw error;
    }
};