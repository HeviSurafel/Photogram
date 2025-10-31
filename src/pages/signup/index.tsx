import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "react-router-dom";
import type { userSignIn } from "@/types";
import { useUserAuth } from "@/context/useAuthContext";
import { useNavigate } from "react-router-dom";
const initialiValue: userSignIn = {
  email: "",
  password: "",
  confirmPassword: "",
};
type Props = {};

const Signup = (props: Props) => {
  const { signup, googleSignIn } = useUserAuth();
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState<userSignIn>(initialiValue);
  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("User Info:", userInfo);
    if (userInfo.password !== userInfo.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    try {
      await signup(userInfo.email, userInfo.password);
      navigate("/");
    } catch (error) {
      console.log("Error during sign up:", error);
    }
  };
  const handleGoogleSignIn= async () => {
    try {
      await googleSignIn();
      navigate("/");
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <div className="flex flex-col justify-center items-center min-h-screen">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Sign Up</CardTitle>
          <CardDescription>
            Enter your details to create an account
          </CardDescription>
          <CardAction>
            <Link to="/login" className="underline text-xl">
              Login
            </Link>
          </CardAction>
        </CardHeader>
        <CardContent>
          <form className="flex flex-col gap-6" onSubmit={handleSignUp}>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="yourname@example.com"
                required
                value={userInfo.email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setUserInfo({ ...userInfo, email: e.target.value });
                }}
              />
            </div>

            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password"> Password</Label>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                required
                value={userInfo.password}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setUserInfo({
                    ...userInfo,
                    password: e.target.value,
                  });
                }}
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <a
                  href="#"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                >
                  Forgot your password?
                </a>
              </div>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Enter your password"
                required
                value={userInfo.confirmPassword}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setUserInfo({
                    ...userInfo,
                    confirmPassword: e.target.value,
                  });
                }}
              />
            </div>

            <Button type="submit" className="w-full">
              Sign Up
            </Button>
            <CardFooter className="flex-col gap-2">
              <Button variant="outline" className="w-full" onClick={handleGoogleSignIn}>
                Sign Up with Google
              </Button>
            </CardFooter>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Signup;
