import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card } from "../components/Ui/card";
import { Button } from "@/components/Ui/button";
import { FormField } from "@/components/Ui/form-field";
import { useAuthValidation } from "@/hooks/useAuthValidation";
import { toast } from "@/hooks/use-toast";

const Login = () => {
  const navigate = useNavigate();
  const { errors, validateField, validateForm } = useAuthValidation();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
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

    const isValid = validateForm(formData, ["username", "password"]);
    if (!isValid) return;

    // Frontend-only: accept any non-empty credentials
    if (formData.username.trim() && formData.password.trim()) {
      toast({ title: "Login Successful", description: "Welcome back!" });
      navigate("/blank");
    } else {
      toast({ title: "Login Failed", description: "Invalid credentials" });
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-3 sm:p-4 bg-main-green">
      <div className="w-full max-w-md bg-white">
        <Card className="bg-card shadow-lg border-0 overflow-hidden">
          {/* Header */}
          <div className="bg-primary text-primary-foreground text-center py-4 sm:py-6 px-4 sm:px-6 bg-secondary-green text-black">
            <h1 className="text-xl sm:text-2xl font-semibold text-black">
              Login
            </h1>
            <p className="text-xs sm:text-sm opacity-90 mt-1 sm:mt-2 text-black">
              Sign in to continue
            </p>
          </div>

          {/* Form */}
          <div className="p-4 sm:p-6 lg:p-8 text-main-green">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 sm:space-y-6 text-black"
            >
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
                className="bg-[#cdbebe]"
              />

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2.5 sm:py-3 text-sm sm:text-base rounded-md transition-colors text-black"
              >
                LOGIN
              </Button>
            </form>

            <div className="text-center mt-5 sm:mt-6 text-black">
              <p className="text-xs sm:text-sm text-muted-foreground text-black">
                Don't have Account?{" "}
                <Link
                  to="/signup"
                  className="text-primary hover:text-primary/80 font-medium transition-colors text-black"
                >
                  Sign Up
                </Link>
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Login;
