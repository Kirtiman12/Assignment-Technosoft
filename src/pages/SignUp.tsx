import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/Ui/card";
import { Button } from "@/components/Ui/button";
import { FormField } from "@/components/Ui/form-field";
import { useAuthValidation, AuthFormData } from "@/hooks/useAuthValidation";
import { toast } from "@/hooks/use-toast";
import { ArrowLeft } from "lucide-react";

const SignUp = () => {
  const navigate = useNavigate();
  const { errors, validateField, validateForm } = useAuthValidation();

  const [formData, setFormData] = useState<AuthFormData>({
    name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleInputBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    validateField(name, value, formData);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const fieldsToValidate = [
      "name",
      "username",
      "email",
      "phone",
      "password",
      "confirmPassword",
    ];

    const isValid = validateForm(formData, fieldsToValidate);

    // If not valid, show the password error if present
    if (!isValid) {
      // Prefer the specific password error popup if it's the cause
      if (errors.password) {
        toast({
          title: "Invalid Password",
          description: errors.password, // e.g., "Password must be at least 6 characters"
          variant: "destructive",
        });
      } else {
        // Fallback: show a generic validation popup
        toast({
          title: "Please fix the errors",
          description: "Some fields are invalid. Check highlighted inputs.",
          variant: "destructive",
        });
      }
      return; // stop here if invalid
    }

    // If valid, continue with your success flow
    toast({
      title: "Account Created Successfully",
      description: "Redirecting to login page...",
    });
    console.log("SignUp form submitted:", formData);

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-3 sm:p-4 bg-main-green">
      <div className="w-full max-w-2xl bg-white">
        <Card className="bg-card shadow-lg border-0 overflow-hidden bg-secondary-green">
          {/* Header */}
          <div className="bg-primary text-primary-foreground py-4 sm:py-6 px-4 sm:px-6 relative">
            <Button
              onClick={() => navigate("/login")}
              variant="ghost"
              size="sm"
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 text-primary-foreground hover:bg-white/10 p-1.5 sm:p-2"
            >
              <ArrowLeft size={18} className="sm:w-5 sm:h-5" />
            </Button>
            <div className="text-center">
              <h1 className="text-lg sm:text-2xl font-semibold">
                Create new Account
              </h1>
            </div>
          </div>

          {/* Form */}
          <div className="p-4 sm:p-6 lg:p-8">
            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
              {/* Name and Username Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-4">
                <FormField
                  label="Name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleInputChange}
                  onBlur={handleInputBlur}
                  error={errors.name}
                  required
                />
                <FormField
                  label="Username"
                  name="username"
                  type="text"
                  value={formData.username}
                  onChange={handleInputChange}
                  onBlur={handleInputBlur}
                  error={errors.username}
                  required
                />
              </div>

              {/* Email and Phone Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-4">
                <FormField
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onBlur={handleInputBlur}
                  error={errors.email}
                  required
                />
                <FormField
                  label="Phone No."
                  name="phone"
                  type="tel"
                  placeholder="+1234567890"
                  value={formData.phone}
                  onChange={handleInputChange}
                  onBlur={handleInputBlur}
                  error={errors.phone}
                  required
                />
              </div>

              {/* Password and Confirm Password Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-4">
                <FormField
                  label="New Password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  onBlur={handleInputBlur}
                  error={errors.password}
                  required
                  showPasswordToggle
                />
                <FormField
                  label="Confirm New Password"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  onBlur={handleInputBlur}
                  error={errors.confirmPassword}
                  required
                  showPasswordToggle
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2.5 sm:py-3 text-sm sm:text-base rounded-md transition-colors mt-6 sm:mt-8"
              >
                SIGN UP
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SignUp;
