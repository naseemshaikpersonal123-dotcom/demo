import { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ navigation hook
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Play, LogIn, UserPlus } from "lucide-react";
import heroImage from "@/assets/hero-learning.jpg";
import TextType from "./TextType";

const Index = () => {
  const [openSignIn, setOpenSignIn] = useState(false);
  const [openRegister, setOpenRegister] = useState(false);

  // states for forms
  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");
  const [registerName, setRegisterName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate(); // ✅ navigation init

  // simple email validation
  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleSignIn = () => {
    if (!validateEmail(signInEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!signInPassword) {
      setError("Password cannot be empty.");
      return;
    }
    setError("");

    // ✅ redirect to /home
    navigate("/home");
  };

  const handleRegister = () => {
    if (!registerName || !registerEmail || !registerPassword) {
      setError("All fields are required.");
      return;
    }
    if (!validateEmail(registerEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");

    // ✅ redirect to /home after registration
    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-background">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="AI-powered learning visualization"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        </div>

        {/* Main Content */}
        <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
              Welcome to{" "}
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                EvolveU
              </span>
              <br />
              <TextType
                text={[
                  "AI-powered Learning",
                  "Personalized Growth",
                  "Happy Learning!"
                ]}
                typingSpeed={75}
                pauseDuration={1500}
                showCursor={true}
                cursorCharacter="|"
              />
            </h1>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              {/* Sign In */}
              <Button
                variant="learning"
                size="lg"
                className="text-lg px-8 py-4 h-auto bg-white/10 text-white border-white/30 hover:bg-white/20"
                onClick={() => setOpenSignIn(true)}
              >
                <LogIn className="mr-2 w-5 h-5" />
                Sign In
              </Button>

              {/* Register */}
              <Button
                variant="learning"
                size="lg"
                className="text-lg px-8 py-4 h-auto bg-white/10 text-white border-white/30 hover:bg-white/20"
                onClick={() => setOpenRegister(true)}
              >
                <UserPlus className="mr-2 w-5 h-5" />
                Register
              </Button>

              {/* Demo */}
              <Button
                variant="learning"
                size="lg"
                className="text-lg px-8 py-4 h-auto bg-white/10 text-white border-white/30 hover:bg-white/20"
              >
                <Play className="mr-2 w-5 h-5" />
                Watch Demo
              </Button>
            </div>
          </div>
        </div>

        {/* Sign In Modal */}
        <Dialog open={openSignIn} onOpenChange={setOpenSignIn}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Sign In</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input
                type="email"
                placeholder="Enter your email"
                value={signInEmail}
                onChange={(e) => setSignInEmail(e.target.value)}
              />
              <Input
                type="password"
                placeholder="Enter your password"
                value={signInPassword}
                onChange={(e) => setSignInPassword(e.target.value)}
              />
              {error && <p className="text-red-500 text-sm">{error}</p>}
            </div>
            <DialogFooter>
              <Button className="w-full" onClick={handleSignIn}>
                Login
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Registration Modal */}
        <Dialog open={openRegister} onOpenChange={setOpenRegister}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Register</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input
                type="text"
                placeholder="Full Name"
                value={registerName}
                onChange={(e) => setRegisterName(e.target.value)}
              />
              <Input
                type="email"
                placeholder="Email"
                value={registerEmail}
                onChange={(e) => setRegisterEmail(e.target.value)}
              />
              <Input
                type="password"
                placeholder="Password"
                value={registerPassword}
                onChange={(e) => setRegisterPassword(e.target.value)}
              />
              {error && <p className="text-red-500 text-sm">{error}</p>}
            </div>
            <DialogFooter>
              <Button className="w-full" onClick={handleRegister}>
                Register
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </section>
    </div>
  );
};

export default Index;
