import { useMemo } from "react";

export function usePersonalViewModel(
  data: { name: string; age: string },
  setData: (k: "name" | "age", v: string) => void
) {
  const isValid = useMemo(
    () => data.name.trim().length > 0 && Number(data.age) > 0,
    [data.name, data.age]
  );
  return {
    name: data.name,
    setName: (v: string) => setData("name", v),
    age: data.age,
    setAge: (v: string) => setData("age", v),
    isValid,
  };
}
