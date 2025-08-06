"use client";

import {
  Box,
  Button,
  Card,
  Flex,
  Heading,
  Text,
  TextField,
} from "@radix-ui/themes";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginForm() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        router.push("/dashboard"); // ✅ Change route if needed
      } else {
        setError(result.message || "Invalid credentials.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Flex align="center" justify="center" className="min-h-screen p-4">
      <Card size="3" style={{ width: "100%", maxWidth: 420 }}>
        <Heading size="5" align="center" mb="4">
          Sign In to Your Account
        </Heading>

        <form onSubmit={handleSubmit}>
          <Box mb="3">
            <Text as="label" size="2" htmlFor="email" mb="1">
              Email Address
            </Text>
            <TextField.Root
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full"
            />
          </Box>

          <Box mb="4">
            <Text as="label" size="2" htmlFor="password" mb="1">
              Password
            </Text>
            <TextField.Root
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full"
            />
          </Box>

          {error && (
            <Text color="red" size="2" mb="3" align="center">
              {error}
            </Text>
          )}

          <Button
            type="submit"
            color="blue"
            disabled={loading}
            className="w-full"
          >
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>
      </Card>
    </Flex>
  );
}
