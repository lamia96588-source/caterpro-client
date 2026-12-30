"use client";

import { Dialog } from "@base-ui/react/dialog";
import { cn } from "cn";
import { MessageCircle, RotateCcw, SendHorizontal, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { SuggestedPackages } from "./suggested-packages";
import { MAX_LENGTH, useChat } from "./use-chat";

const EXAMPLES = [
  "A birthday party for 80 guests, budget 40,000 BDT",
  "What is in your wedding packages?",
  "When do I have to pay?",
];

/** `isCompact` keeps the button to its icon, so it covers less of a dashboard. */
export function AssistantChat({ isCompact = false }: { isCompact?: boolean }) {
  const chat = useChat();
  const { messages, isThinking, error } = chat;
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  // Keeps the newest message in view, also while the assistant is writing
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, isThinking, error, isOpen]);

  function toggle(open: boolean) {
    if (open && !isThinking) chat.load();
    setIsOpen(open);
  }

  function send(text: string) {
    const question = text.trim();
    if (!question || isThinking) return;
    setDraft("");
    chat.ask(question);
    inputRef.current?.focus();
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    send(draft);
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={toggle} modal={false} disablePointerDismissal>
      <Dialog.Trigger
        render={
          <Button
            size="lg"
            aria-label="Ask CaterPro Assistant"
            className={cn(
              "fixed right-4 bottom-4 z-30 rounded-full border-2 border-card shadow-lg shadow-primary/25 data-popup-open:opacity-0 max-sm:size-14 max-sm:px-0 sm:right-6 sm:bottom-6",
              isCompact && "size-14 px-0",
            )}
          />
        }
      >
        <MessageCircle className="size-5" aria-hidden="true" />
        {!isCompact && <span className="max-sm:hidden">Ask the assistant</span>}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Popup
          initialFocus={inputRef}
          className="fixed inset-0 z-50 flex flex-col bg-card shadow-2xl shadow-primary/25 transition duration-200 outline-none data-ending-style:translate-y-4 data-ending-style:opacity-0 data-starting-style:translate-y-4 data-starting-style:opacity-0 motion-reduce:transition-none sm:inset-auto sm:right-6 sm:bottom-6 sm:h-[min(40rem,calc(100dvh-3rem))] sm:w-104 sm:overflow-hidden sm:rounded-xl sm:border"
        >
          <header className="flex items-center gap-1 bg-primary py-3 pr-3 pl-5 text-primary-foreground">
            <Dialog.Title className="mr-auto text-lg">CaterPro Assistant</Dialog.Title>
            {messages.length > 0 && (
              <Button
                variant="ghost"
                size="icon"
                aria-label="Start a new chat"
                disabled={isThinking}
                onClick={chat.clear}
                className="hover:bg-primary-foreground/15 hover:text-primary-foreground"
              >
                <RotateCcw className="size-4.5" />
              </Button>
            )}
            <Dialog.Close
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Close chat"
                  className="hover:bg-primary-foreground/15 hover:text-primary-foreground"
                />
              }
            >
              <X className="size-5" />
            </Dialog.Close>
          </header>

          <div
            ref={logRef}
            role="log"
            aria-label="Conversation"
            aria-busy={isThinking}
            tabIndex={0}
            className="grid flex-1 content-start gap-4 overflow-y-auto overscroll-contain p-5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
          >
            {messages.length === 0 && (
              <>
                <p>
                  Tell me about your event: the type, the number of guests, your budget and the food
                  you like. I will look for packages that fit.
                </p>
                <ul className="grid justify-items-start gap-2">
                  {EXAMPLES.map((example) => (
                    <li key={example}>
                      <Button
                        variant="outline"
                        className="h-auto min-h-10 py-2 text-left whitespace-normal"
                        onClick={() => send(example)}
                      >
                        {example}
                      </Button>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {messages.map(({ role, text, guests, packages }, index) =>
              role === "user" ? (
                <p
                  key={index}
                  className="max-w-[85%] justify-self-end rounded-xl rounded-br-sm bg-secondary px-4 py-2.5 break-words whitespace-pre-line text-secondary-foreground"
                >
                  <span className="sr-only">You: </span>
                  {text}
                </p>
              ) : (
                <div key={index} className="grid gap-3">
                  <p className="max-w-[92%] justify-self-start rounded-xl rounded-bl-sm bg-muted px-4 py-2.5 break-words whitespace-pre-line">
                    <span className="sr-only">Assistant: </span>
                    {text}
                  </p>
                  {packages && packages.length > 0 && (
                    <SuggestedPackages
                      items={packages}
                      guests={guests ?? 0}
                      onOpen={() => setIsOpen(false)}
                    />
                  )}
                </div>
              ),
            )}

            {isThinking && (
              <p role="status" className="flex items-center gap-3 text-muted-foreground">
                <span aria-hidden="true" className="flex gap-1">
                  {[0, 150, 300].map((delay) => (
                    <span
                      key={delay}
                      style={{ animationDelay: `${delay}ms` }}
                      className="size-2 animate-pulse rounded-full bg-primary"
                    />
                  ))}
                </span>
                Looking through the packages
              </p>
            )}
            {error && !isThinking && (
              <div role="alert" className="grid justify-items-start gap-3 rounded-lg bg-destructive/10 px-4 py-3">
                <p>{error}</p>
                <Button variant="outline" onClick={chat.retry}>
                  Try again
                </Button>
              </div>
            )}
          </div>

          <form onSubmit={onSubmit} className="flex items-end gap-2 border-t p-3">
            <Textarea
              ref={inputRef}
              aria-label="Your message"
              placeholder="Write your question"
              value={draft}
              maxLength={MAX_LENGTH}
              rows={1}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                // Enter also confirms a word while typing Bangla, so that one is left alone
                if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
                event.preventDefault();
                send(draft);
              }}
              className="max-h-32 min-h-10 resize-none px-3 py-2"
            />
            <Button
              type="submit"
              size="icon"
              aria-label="Send message"
              disabled={isThinking || !draft.trim()}
            >
              <SendHorizontal className="size-4.5" />
            </Button>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
