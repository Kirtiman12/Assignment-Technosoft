import React from "react";
import { cn } from "@/lib/utils";
import { Input } from "../Ui/input";
import { Label } from "../Ui/label";
import { Eye, EyeOff } from "lucide-react";

interface FormFieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  error?: string;
  required?: boolean;
  showPasswordToggle?: boolean;
  className?: string;
}

export const FormField = React.forwardRef<HTMLInputElement, FormFieldProps>(
  (
    {
      label,
      name,
      type = "text",
      placeholder,
      value,
      onChange,
      onBlur,
      error,
      required = false,
      showPasswordToggle = false,
      className,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = React.useState(false);
    const inputType = showPasswordToggle && showPassword ? "text" : type;

    return (
      <div className={cn("space-y-1.5 sm:space-y-2", className)}>
        <Label
          htmlFor={name}
          className="text-xs sm:text-sm font-medium text-muted-foreground uppercase tracking-wider"
        >
          {label}
          {required && <span className="text-destructive ml-1">*</span>}
        </Label>
        <div className="relative">
          <Input
            ref={ref}
            id={name}
            name={name}
            type={inputType}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            className={cn(
              "w-full px-3 py-2 sm:py-2.5 text-sm sm:text-base border-b-2 border-t-0 border-l-0 border-r-0 border-input-border bg-transparent rounded-none focus:border-primary focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0",
              error && "border-destructive",
              showPasswordToggle && "pr-10"
            )}
            {...props}
          />
          {showPasswordToggle && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {showPassword ? (
                <EyeOff size={18} className="sm:w-5 sm:h-5" />
              ) : (
                <Eye size={18} className="sm:w-5 sm:h-5" />
              )}
            </button>
          )}
        </div>
        {error && (
          <p className="text-xs sm:text-sm text-destructive mt-1">{error}</p>
        )}
      </div>
    );
  }
);

FormField.displayName = "FormField";
