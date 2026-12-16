import { useEffect, useState } from "react";
import { useEmployeesQuery } from "@/entities/employee";
import { debounce } from "@/shared/lib";

export function useEmployeesTable() {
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

  const { data, isLoading, isFetching, isPaused, isPlaceholderData, isError, refetch } =
    useEmployeesQuery({ search: search || undefined, departmentId });
  const count = isPlaceholderData || isError ? undefined : data?.length;
  const isUpdating = isPlaceholderData && isFetching;

  function resetFilters() {
    debouncedSearch.cancel();
    setInput("");
    setSearch("");
    setDepartmentId(undefined);
  }

  return {
    employees: count !== undefined || isUpdating ? data : undefined,
    count,
    isEmpty: count === 0,
    isLoading,
    isUpdating,
    isPaused,
    isFetching,
    isError,
    refetch,
    input,
    setInput,
    departmentId,
    setDepartmentId,
    hasFilters: Boolean(search) || departmentId !== undefined,
    resetFilters,
  };
}
