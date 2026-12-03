"use client";

import { type QueryKey, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import type { ApiError } from "@/core/api/api-error";
import { api } from "@/core/api/axios-instance";
import { unwrap } from "@/core/api/unwrap";

type UseFetchOptions = {
  queryKey: QueryKey;
  route: string;
  params?: Record<string, unknown>;
  enabled?: boolean;
};

export function useFetch<TData>({ queryKey, route, params, enabled }: UseFetchOptions) {
  return useQuery<TData, ApiError>({
    queryKey: params ? [...queryKey, params] : queryKey,
    queryFn: async () => unwrap<TData>((await api.get(route, { params })).data),
    enabled,
  });
}

type MutationOptions<TResult> = {
  route: string;
  mutationKey?: QueryKey;
  invalidateKeys?: QueryKey[];
  onSuccess?: (result: TResult) => void;
  onError?: (error: ApiError) => void;
};

type FeedbackMessages = { success: string; error: string };

function useMutationFeedback<TResult>(
  { invalidateKeys = [], onSuccess, onError }: MutationOptions<TResult>,
  messages: FeedbackMessages,
) {
  const queryClient = useQueryClient();

  return {
    onSuccess: (result: TResult) => (onSuccess ? onSuccess(result) : toast.success(messages.success)),
    onError: (error: ApiError) =>
      onError ? onError(error) : toast.error(messages.error, { description: error.message }),
    onSettled: () =>
      Promise.all(invalidateKeys.map((queryKey) => queryClient.invalidateQueries({ queryKey }))),
  };
}

export function useCreate<TInput, TResult = TInput>(options: MutationOptions<TResult>) {
  const feedback = useMutationFeedback(options, {
    success: "Criado com sucesso!",
    error: "Ocorreu um erro ao criar!",
  });

  return useMutation<TResult, ApiError, TInput>({
    mutationKey: options.mutationKey,
    mutationFn: async (input) => unwrap<TResult>((await api.post(options.route, input)).data),
    ...feedback,
  });
}

type UpdateOptions<TResult> = MutationOptions<TResult> & { method?: "patch" | "put" };

export function useUpdate<TInput, TResult = TInput>({
  method = "patch",
  ...options
}: UpdateOptions<TResult>) {
  const feedback = useMutationFeedback(options, {
    success: "Atualizado com sucesso!",
    error: "Ocorreu um erro ao atualizar!",
  });

  return useMutation<TResult, ApiError, { id: string; data: TInput }>({
    mutationKey: options.mutationKey,
    mutationFn: async ({ id, data }) =>
      unwrap<TResult>((await api[method](`${options.route}/${encodeURIComponent(id)}`, data)).data),
    ...feedback,
  });
}

export function useDelete(options: MutationOptions<void>) {
  const feedback = useMutationFeedback(options, {
    success: "Excluído com sucesso!",
    error: "Ocorreu um erro ao excluir!",
  });

  return useMutation<void, ApiError, string>({
    mutationKey: options.mutationKey,
    mutationFn: async (id) => {
      await api.delete(`${options.route}/${encodeURIComponent(id)}`);
    },
    ...feedback,
  });
}
