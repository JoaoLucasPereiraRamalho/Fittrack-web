import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  accountDeletionCancel,
  accountDeletionSchedule,
  accountDeletionStatus,
  dataExportLatest,
  dataExportRequest,
  type DataExportLatest200,
} from "@/api/generated/fittrack";

export type DataExport = NonNullable<DataExportLatest200["data"]>;

export const accountKeys = {
  all: ["account"] as const,
  dataExport: () => [...accountKeys.all, "data-export"] as const,
  deletion: () => [...accountKeys.all, "deletion"] as const,
};

/** Última exportação; enquanto o arquivo está sendo montado, confere de novo a cada 5 s. */
export function useDataExport() {
  return useQuery({
    queryKey: accountKeys.dataExport(),
    queryFn: async () => (await dataExportLatest()).data,
    refetchInterval: (query) =>
      query.state.data?.status === "PENDING" ? 5_000 : false,
  });
}

export function useRequestDataExport() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (password: string) =>
      (await dataExportRequest({ password })).data,
    onSuccess: (data) => client.setQueryData(accountKeys.dataExport(), data),
  });
}

export function useAccountDeletion(enabled = true) {
  return useQuery({
    queryKey: accountKeys.deletion(),
    queryFn: async () => (await accountDeletionStatus()).data,
    enabled,
  });
}

export function useScheduleDeletion() {
  return useMutation({
    mutationFn: async (password: string) =>
      (await accountDeletionSchedule({ password })).data,
  });
}

export function useCancelDeletion() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: () => accountDeletionCancel(),
    onSuccess: () => client.setQueryData(accountKeys.deletion(), null),
  });
}
