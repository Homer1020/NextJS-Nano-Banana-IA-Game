'use client';

import Image from "next/image";
import { useEffect } from "react";
import { useZombieGame } from "./hooks/use-zombie-game";
import { GameLoader } from "./components/game-loader";
import { GameMessage } from "./components/game-message";
import { GameInput } from "./components/game-input";
import { Conversation, ConversationContent, ConversationScrollButton } from "@/components/ai-elements/conversation";

export default function Home() {
  const { messages, input, isLoading, handleSubmit, handleInputChange }  = useZombieGame();

  return (
    <div className="h-screen p-8 max-w-xl mx-auto">
      <div className="flex flex-col h-full">
          <Conversation>
          <ConversationContent>
            {
              messages.map(message => (
                <GameMessage message={message} />
              ))
            }
            {
              isLoading && <GameLoader /> 
            }
          </ConversationContent>
          <ConversationScrollButton />
        </Conversation>

        <GameInput
          input={input}
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
          isLoading={isLoading}
      />
      </div>
    </div>
  );
}
