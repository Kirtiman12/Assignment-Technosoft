import React, { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/Ui/button";
import { Card } from "@/components/Ui/card";

const Homepage = () => {
  return (
    <>
      <div className="min-h-screen bg-background flex items-center justify-center p-3 sm:p-4">
        <div className="text-center space-y-6 sm:space-y-8">
          <Card className="bg-card p-4 sm:p-6 lg:p-8 shadow-lg max-w-md mx-auto">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 text-foreground">
              Authentication App
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground mb-6 sm:mb-8">
              Secure login and registration system with comprehensive validation
            </p>

            <div className="space-y-3 sm:space-y-4">
              <Link to="/login" className="block">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-2.5 sm:py-3 text-sm sm:text-base">
                  Go to Login
                </Button>
              </Link>

              <Link to="/signup" className="block">
                <Button
                  variant="outline"
                  className="w-full py-2.5 sm:py-3 text-sm sm:text-base"
                >
                  Create New Account
                </Button>
              </Link>
            </div>
          </Card>

          <div className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto px-2">
            <p>
              This application features comprehensive form validation,
              responsive design, and a beautiful teal/green color scheme
              matching your design specifications.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Homepage;
