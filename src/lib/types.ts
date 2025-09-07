export interface GameMessage {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    image?: GeneratedImage;
    imageLoading?: boolean;
}

export interface GeneratedImage {
    base64Data: string;
    mediaType: string;
    uint8Array?: Uint8Array;
}

export interface ConversationMessage {
    role: 'user' | 'assistant';
    content: string;
}

export interface GenerateStoryRequest {
    userMessage: string;
    conversationHistory: ConversationMessage[];
    isStart: boolean;
}

export interface GenerateImageRequest {
    imagePrompt: string;
}

export interface GenerateStoryResponse {
    narrative: string;
    imagePrompt?: GeneratedImage;
}