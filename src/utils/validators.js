export const validators = {
    name: (value) => {
        if (!value) return "Name is required";
        if (value.length < 20) return "Name must be at least 20 characters";
        if (value.length > 60) return "Name cannot exceed 60 characters";
        return null;
    },

    email: (value) => {
        if (!value) return "Email is required";
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regex.test(value)) return "Please enter a valid email address";
        return null;
    },

    password: (value) => {
        if (!value) return "Password is required";
        if (value.length < 8 || value.length > 16)
            return "Password must be 8–16 characters";
        if (!/[A-Z]/.test(value)) return "Password must include at least one uppercase letter";
        if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(value))
            return "Password must include at least one special character";
        return null;
    },

    address: (value) => {
        if (!value) return "Address is required";
        if (value.length > 400) return "Address cannot exceed 400 characters";
        return null;
    },

    rating: (value) => {
        const num = Number(value);
        if (!value) return "Rating is required";
        if (num < 1 || num > 5) return "Rating must be between 1 and 5";
        return null;
    },
};

export const validateForm = (fields, data) => {
    const errors = {};
    fields.forEach((field) => {
        const error = validators[field]?.(data[field]);
        if (error) errors[field] = error;
    });
    return errors;
};
