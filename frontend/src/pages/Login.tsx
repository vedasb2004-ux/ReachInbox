
import { Mail } from "lucide-react";
import Button from "../components/Button";
import { authService } from "../services/auth.service";

export default function Login() {
  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-icon">
          <Mail size={35} />
        </div>

        <h1>Welcome to ReachInbox</h1>
        <p>Sign in to manage your email campaigns.</p>

        <Button
          block
          onClick={authService.googleLogin}
        >
          Continue with Google
        </Button>

        <small>Secure Google authentication</small>
      </div>
    </div>
  );
}
