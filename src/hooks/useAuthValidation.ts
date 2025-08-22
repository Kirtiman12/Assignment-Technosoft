import { useState, useCallback } from 'react';

export interface ValidationErrors {
  name?: string;
  username?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
}

export interface AuthFormData {
  name: string;
  username: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

export const useAuthValidation = () => {
  const [errors, setErrors] = useState<ValidationErrors>({});

  const validateName = useCallback((name: string): string | undefined => {
    if (!name) return "Name is required";
    if (!/^[A-Za-z\s]+$/.test(name)) return "Name can only contain alphabets and spaces";
    if (name.length < 2) return "Name must be at least 2 characters";
    return undefined;
  }, []);

  const validateUsername = useCallback((username: string): string | undefined => {
    if (!username) return "Username is required";
    if (!/^[A-Za-z0-9@#$%^&+=._-]+$/.test(username)) return "Username can contain alphanumeric characters and special characters only";
    if (username.length < 3) return "Username must be at least 3 characters";
    return undefined;
  }, []);

  const validateEmail = useCallback((email: string): string | undefined => {
    if (!email) return "Email is required";
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) return "Please enter a valid email address";
    return undefined;
  }, []);

  const validatePhone = useCallback((phone: string): string | undefined => {
    if (!phone) return "Phone number is required";
    // Allow country code with + and numbers, spaces, hyphens, parentheses
    const phoneRegex = /^\+?[1-9]\d{1,14}$/;
    const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
    if (!phoneRegex.test(cleanPhone)) return "Please enter a valid phone number with country code";
    return undefined;
  }, []);

  const validatePassword = useCallback((password: string, username?: string): string | undefined => {
    if (!password) return "Password is required";
    if (password.length < 6) return "Password must be at least 6 characters";
    if (!/^[A-Za-z0-9@#$%^&+=._-]+$/.test(password)) return "Password can contain alphanumeric characters and special characters only";
    if (username && password.toLowerCase() === username.toLowerCase()) return "Password cannot be the same as username";
    return undefined;
  }, []);

  const validateConfirmPassword = useCallback((confirmPassword: string, password: string): string | undefined => {
    if (!confirmPassword) return "Please confirm your password";
    if (confirmPassword !== password) return "Passwords do not match";
    return undefined;
  }, []);

  const validateField = useCallback((field: string, value: string, formData?: Partial<AuthFormData>) => {
    let error: string | undefined;

    switch (field) {
      case 'name':
        error = validateName(value);
        break;
      case 'username':
        error = validateUsername(value);
        break;
      case 'email':
        error = validateEmail(value);
        break;
      case 'phone':
        error = validatePhone(value);
        break;
      case 'password':
        error = validatePassword(value, formData?.username);
        break;
      case 'confirmPassword':
        error = validateConfirmPassword(value, formData?.password || '');
        break;
      default:
        break;
    }

    setErrors(prev => ({
      ...prev,
      [field]: error
    }));

    return !error;
  }, [validateName, validateUsername, validateEmail, validatePhone, validatePassword, validateConfirmPassword]);

  const validateForm = useCallback((formData: Partial<AuthFormData>, fields: string[]) => {
    const newErrors: ValidationErrors = {};
    let isValid = true;

    fields.forEach(field => {
      const value = formData[field as keyof AuthFormData] || '';
      let error: string | undefined;

      switch (field) {
        case 'name':
          error = validateName(value);
          break;
        case 'username':
          error = validateUsername(value);
          break;
        case 'email':
          error = validateEmail(value);
          break;
        case 'phone':
          error = validatePhone(value);
          break;
        case 'password':
          error = validatePassword(value, formData.username);
          break;
        case 'confirmPassword':
          error = validateConfirmPassword(value, formData.password || '');
          break;
        default:
          break;
      }

      if (error) {
        newErrors[field as keyof ValidationErrors] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  }, [validateName, validateUsername, validateEmail, validatePhone, validatePassword, validateConfirmPassword]);

  const clearErrors = useCallback(() => {
    setErrors({});
  }, []);

  const clearFieldError = useCallback((field: string) => {
    setErrors(prev => ({
      ...prev,
      [field]: undefined
    }));
  }, []);

  return {
    errors,
    validateField,
    validateForm,
    clearErrors,
    clearFieldError
  };
};