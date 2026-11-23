import { useMutation } from "@tanstack/react-query";
import { feedbackSend, type FeedbackSendBody } from "@/api/generated/fittrack";

export type FeedbackCategory = FeedbackSendBody["category"];

export function useSendFeedback() {
  return useMutation({
    mutationFn: async (body: FeedbackSendBody) => (await feedbackSend(body)).data,
  });
}
