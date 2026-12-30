import { useState } from "react";
import { ApiError, request } from "@/lib/http";
import type { AssistantAnswer, ChatMessage } from "./types";

const KEY = "caterpro:chat";
/** The API accepts up to 12 messages of 1500 characters. */
const MEMORY = 11;
export const MAX_LENGTH = 1500;

function readSaved(): ChatMessage[] {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

/** The conversation lasts until the browser tab is closed. */
export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [error, setError] = useState<string>();

  function save(next: ChatMessage[]) {
    setMessages(next);
    sessionStorage.setItem(KEY, JSON.stringify(next));
  }

  async function answer(history: ChatMessage[]) {
    setIsThinking(true);
    setError(undefined);
    try {
      const { reply, guests, packages } = await request<AssistantAnswer>("/api/assistant", {
        method: "POST",
        body: {
          messages: history
            .slice(-MEMORY)
            .map(({ role, text }) => ({ role, text: text.slice(0, MAX_LENGTH) })),
        },
        timeoutMs: 40_000,
      });
      save([...history, { role: "assistant", text: reply, guests, packages }]);
    } catch (problem) {
      if (!(problem instanceof ApiError)) throw problem;
      setError(problem.message);
    } finally {
      setIsThinking(false);
    }
  }

  return {
    messages,
    isThinking,
    error,
    load: () => setMessages(readSaved()),
    clear: () => {
      save([]);
      setError(undefined);
    },
    ask(text: string) {
      const history: ChatMessage[] = [...messages, { role: "user", text }];
      save(history);
      return answer(history);
    },
    /** Sends the last question again after an error. */
    retry: () => answer(messages),
  };
}
