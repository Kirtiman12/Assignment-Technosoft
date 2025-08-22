import { useAuth } from "../context/Authcontext";
import { Button } from "@/components/Ui/button";
import { useNavigate } from "react-router-dom";

export default function Blank() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); // clears the token/session
    navigate("/login"); // redirect to login
  };
  return (
    <div className="min-h-screen bg-background flex items-center justify-center bg-white">
      <Button
        onClick={handleLogout}
        className="bg-primary text-primary-foreground text-3xl text-white bg-black font-bold"
      >
        Logout
      </Button>
    </div>
  );
}
