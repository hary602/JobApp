"use client";

import {
  Box,
  Button,
  Card,
  Flex,
  Heading,
  Select,
  Text,
  TextField,
} from "@radix-ui/themes";
import { useRouter } from "next/navigation";
import { useState } from "react";

type SignUpFormState = {
  email: string;
  password: string;
  role: string;
};

export default function SignUpPage() {
  const [form, setForm] = useState<SignUpFormState>({
    email: "",
    password: "",
    role: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.role) {
      setError("Please select a role.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        router.push("/login");
      } else {
        setError(data.message || "Signup failed. Please try again.");
      }
    } catch (err) {
      setError("An unexpected error occurred.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Flex align="center" justify="center" className="min-h-[90vh] p-4">
      <Card size="3" style={{ width: "100%", maxWidth: 400 }}>
        <Heading size="4" mb="4" align="center">
          Create Account
        </Heading>

        <form onSubmit={handleSubmit}>
          <Box mb="3">
            <Text as="label" size="2" mb="1" htmlFor="email">
              Email
            </Text>
            <TextField.Root
              id="email"
              type="email"
              required
              placeholder="Enter your email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full"
            />
          </Box>

          <Box mb="3">
            <Text as="label" size="2" mb="1" htmlFor="password">
              Password
            </Text>
            <TextField.Root
              id="password"
              type="password"
              required
              placeholder="Enter your password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full"
            />
          </Box>

          <Box mb="4">
            <Text as="label" size="2" mb="1">
              Select Role
            </Text>
            <Select.Root
              value={form.role}
              onValueChange={(value) => setForm({ ...form, role: value })}
            >
              <Select.Trigger placeholder="Choose a role" className="w-full" />
              <Select.Content>
                <Select.Item value="Admin">Admin</Select.Item>
                <Select.Item value="User">User</Select.Item>
              </Select.Content>
            </Select.Root>
          </Box>

          {error && (
            <Text color="red" size="2" mb="3">
              {error}
            </Text>
          )}

          <Button type="submit" color="blue" className="w-full" disabled={loading}>
            {loading ? "Creating Account..." : "Sign Up"}
          </Button>
        </form>
      </Card>
    </Flex>
  );
}
