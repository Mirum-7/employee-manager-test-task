import { useEmployeesQuery, type EmployeeFilters } from "@/entities/employee";

export function useEmployeesTable(filters: EmployeeFilters) {
  const { data, isLoading, isFetching, isPaused, isPlaceholderData, isError, refetch } =
    useEmployeesQuery(filters);
  const hasError = isError && !isFetching;
  const employees = hasError || (isPlaceholderData && !isFetching) ? undefined : data;
  const isUpdating = isFetching && data !== undefined;
  const count = isUpdating ? undefined : employees?.length;

  return {
    employees,
    count,
    isEmpty: count === 0,
    isLoading,
    isUpdating,
    isPaused,
    isFetching,
    isError: hasError,
    refetch,
  };
}
