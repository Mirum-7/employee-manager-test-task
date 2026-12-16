import { useEffect, useState } from "react";
import { debounce } from "@/shared/lib";

export function useEmployeeFilters() {
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [departmentId, setDepartmentId] = useState<number>();
  const [debouncedSearch] = useState(() => debounce(setSearch, 300));
  const value = input.trim();

  useEffect(() => {
    if (value === search) {
      return;
    }

    debouncedSearch(value);
    return debouncedSearch.cancel;
  }, [value, search, debouncedSearch]);

  function resetFilters() {
    debouncedSearch.cancel();
    setInput("");
    setSearch("");
    setDepartmentId(undefined);
  }

  return {
    params: { search: search || undefined, departmentId },
    input,
    setInput,
    departmentId,
    setDepartmentId,
    hasFilters: Boolean(search) || departmentId !== undefined,
    resetFilters,
  };
}
