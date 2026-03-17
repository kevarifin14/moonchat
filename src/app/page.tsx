"use client";

import { useChat } from "@ai-sdk/react";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";
import {
  PromptInputProvider,
  PromptInput,
  PromptInputTextarea,
  PromptInputSubmit,
} from "@/components/ai-elements/prompt-input";
import { Suggestions, Suggestion } from "@/components/ai-elements/suggestion";
import {
  Tool,
  ToolHeader,
  ToolContent,
  ToolOutput,
} from "@/components/ai-elements/tool";

const SUGGESTIONS = [
  "What are my wallet balances?",
  "Show me trending tokens on Solana",
  "What prediction markets are hot?",
  "List my wallets",
  "What stores accept crypto?",
  "Check my virtual account status",
];

export default function Chat() {
  const chat = useChat({ chatOptions: { maxSteps: 10 } } as any);
  const { messages, status } = chat;
  const isLoading = status === "streaming" || status === "submitted";
  const isEmpty = messages.length === 0;

  return (
    <div className="flex h-screen flex-col bg-background">
      {/* Header */}
      <div className="border-b px-6 py-3">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
            M
          </div>
          <div>
            <h1 className="text-sm font-semibold">MoonChat</h1>
            <p className="text-xs text-muted-foreground">
              Chat with your crypto — powered by MoonPay CLI
            </p>
          </div>
        </div>
      </div>

      {/* Conversation */}
      <Conversation className="flex-1">
        <ConversationContent className="mx-auto max-w-3xl px-6 py-6">
          {isEmpty ? (
            <div className="flex flex-col items-center justify-center pt-20">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary mb-6">
                M
              </div>
              <h2 className="text-xl font-semibold mb-2">
                What can I help you with?
              </h2>
              <p className="text-sm text-muted-foreground mb-8 text-center max-w-md">
                I can check balances, swap tokens, bridge across chains, explore
                prediction markets, shop with crypto, and manage fiat ramps.
              </p>
              <Suggestions className="justify-center flex-wrap">
                {SUGGESTIONS.map((s) => (
                  <Suggestion
                    key={s}
                    suggestion={s}
                    onClick={() =>
                      chat.sendMessage({ text: s })
                    }
                  >
                    {s}
                  </Suggestion>
                ))}
              </Suggestions>
            </div>
          ) : (
            <div className="space-y-6">
              {messages.map((m) => (
                <Message key={m.id} from={m.role}>
                  <MessageContent>
                    {m.parts?.map((part, i) => {
                      if (part.type.startsWith("tool-")) {
                        const p = part as any;
                        const toolName = p.toolName || p.toolCallId || "tool";
                        const state = p.state;
                        return (
                          <Tool key={`tool-${i}`}>
                            <ToolHeader
                              title={toolName.replace(/_/g, " ")}
                              type={part.type as any}
                              state={
                                state === "output-available"
                                  ? "output-available"
                                  : state === "output-error"
                                    ? "output-error"
                                    : "input-available"
                              }
                            />
                            {(state === "output-available" || p.output) && (
                              <ToolContent>
                                <ToolOutput
                                  output={
                                    typeof p.output === "string"
                                      ? p.output
                                      : JSON.stringify(p.output, null, 2)
                                  }
                                  errorText={p.errorText}
                                />
                              </ToolContent>
                            )}
                          </Tool>
                        );
                      }
                      if (part.type === "text" && (part as any).text) {
                        return (
                          <MessageResponse key={`text-${i}`}>
                            {(part as any).text}
                          </MessageResponse>
                        );
                      }
                      return null;
                    })}
                  </MessageContent>
                </Message>
              ))}
            </div>
          )}
          <ConversationScrollButton />
        </ConversationContent>
      </Conversation>

      {/* Prompt Input */}
      <div className="border-t px-6 py-4">
        <div className="mx-auto max-w-3xl">
          <PromptInputProvider>
            <PromptInput
              onSubmit={(message) => {
                chat.sendMessage({ text: message.text || "" });
              }}
            >
              <PromptInputTextarea
                placeholder="Ask about your crypto..."
                autoFocus
              />
              <PromptInputSubmit disabled={isLoading} />
            </PromptInput>
          </PromptInputProvider>
          <p className="mt-2 text-center text-[10px] text-muted-foreground">
            MoonChat uses MoonPay CLI locally. Swaps and transfers require
            confirmation.
          </p>
        </div>
      </div>
    </div>
  );
}
