import { PromptInput, PromptInputTextarea, PromptInputSubmit } from "@/components/ai-elements/prompt-input";
import { UI_MESSAGES } from "@/lib/conts";

interface GameInputProps {
    input: string,
    onInputChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void,
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void,
    isLoading: boolean
}

export function GameInput({input, onInputChange, onSubmit, isLoading}: GameInputProps) {
    const inputTrimmed = input.trim();
    const inputIsDisabled = isLoading || inputTrimmed === '';
    return (
        <PromptInput onSubmit={onSubmit}>
            <PromptInputTextarea disabled={isLoading} placeholder={UI_MESSAGES.PLACEHOLDERS.INPUT} value={input} onChange={onInputChange} />
            <PromptInputSubmit disabled={inputIsDisabled} />
        </PromptInput>
    )
};