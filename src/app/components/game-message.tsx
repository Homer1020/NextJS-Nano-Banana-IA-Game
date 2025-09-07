import { Image } from "@/components/ai-elements/image";
import { Loader } from "@/components/ai-elements/loader";
import { Message, MessageContent } from "@/components/ai-elements/message";
import { Response } from "@/components/ai-elements/response";
import { UI_MESSAGES } from "@/lib/conts";
import { GameMessage as GameMessageType } from "@/lib/types";

export function GameMessage({ message }: { message: GameMessageType }) {
    const { content, image, role, imageLoading } = message;

    return (
        <Message from={role}>
            <MessageContent>
                {
                    imageLoading && role === 'assistant' && (
                        <div className="flex mb-4 items-center space-x-2 justify-center aspect-video">
                            <Loader />
                            <span>{UI_MESSAGES.LOADING.IMAGE}</span>
                        </div>
                    )
                }
                {image && (
                    <picture className="w-full">
                        <Image
                            base64={image.base64Data}
                            mediaType={image.mediaType}
                            uint8Array={image.uint8Array!}
                            alt='Zombie apocalypse pixel art image'
                            className='w-full h-auto aspect-video object-cover object-center pixelated'
                        />
                    </picture>
                )}
                <Response>
                    {content}
                </Response>
            </MessageContent>
        </Message>
    );
}