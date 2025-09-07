import { GameMessage, GenerateStoryResponse } from "@/lib/types";
import React, { useEffect, useState } from "react";

export function useZombieGame() {
    const [messages, setMessages] = useState<GameMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        startGame();
    }, []);

    const startGame = async () => {
        setIsLoading(true);

        try {
            const response = await fetch("/api/generate-story", {
                method: "POST",
                body: JSON.stringify({ isStart: true }),
            });

            if(!response.ok) {
                throw new Error('Failed to generate story');
            }

            const data = await response.json();
        
            const messageId = crypto.randomUUID();

            const newMessage: GameMessage = {
                id: messageId,
                role: 'assistant',
                content: data.narrative,
                imageLoading: true
            }

            setMessages([newMessage]);
            generateImage(messageId, data.imagePrompt);
        } catch(err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }

    const generateImage = async (messageId: string, imagePrompt: string) => {
        try {
            const response = await fetch('/api/generate-image', {
                method: 'POST',
                body: JSON.stringify({
                    imagePrompt: imagePrompt
                })
            });
    
            if(!response.ok) {
                throw new Error('Failed to generate image');
            }
    
            const imageData = await response.json();
    
            setMessages(prevMessages => prevMessages.map(message => {
                if(messageId === message.id) {
                    return {...message, image: imageData.image, imageLoading: false}
                }
                return message
            }));
        } catch(err) {
            console.error(err);
        }
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        console.log({input, isLoading})

        if(!input.trim() || isLoading) return;

        const userMessage: GameMessage = {
            id: crypto.randomUUID(),
            role: 'user',
            content: input
        }

        setIsLoading(true);
        setInput('');
        setMessages(prevMessages => [...prevMessages, userMessage]);

        try {
            const response = await fetch('/api/generate-story', {
                method: 'POST',
                body: JSON.stringify({
                    userMessage: input,
                    conversationHistory: messages,
                    isStart: false
                })
            });

            if(!response.ok) throw new Error('Failed to generate history');

            const data = await response.json() as GenerateStoryResponse;

            const messageId = crypto.randomUUID();

            const assistantMessage: GameMessage = {
                id: messageId,
                role: 'assistant',
                content: data.narrative,
                imageLoading: true
            }

            setMessages(prevMessages => [...prevMessages, assistantMessage]);
            generateImage(messageId, data.imagePrompt);
        } catch(err) {
            console.error('Error generating story:', err);
        } finally {
            setIsLoading(false);
        }
    }

    const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setInput(e.target.value);
    }

    return { messages, input, isLoading, handleSubmit, handleInputChange }
}