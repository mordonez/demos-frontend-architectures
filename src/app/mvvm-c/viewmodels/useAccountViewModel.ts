import { useMemo } from "react";

export function useAccountViewModel(
  data: { email: string; password: string },
  setData: (k: "email" | "password", v: string) => void
) {
  const isValid = useMemo(
    () => data.email.includes("@") && data.password.length >= 6,
    [data.email, data.password]
  );
  return {
    email: data.email,
    setEmail: (v: string) => setData("email", v),
    password: data.password,
    setPassword: (v: string) => setData("password", v),
    isValid,
  };
}
