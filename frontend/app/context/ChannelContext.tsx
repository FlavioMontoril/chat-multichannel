"use client"

import React, { createContext, useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";

export interface IMessage {
    id: string; // agora cada mensagem tem id único
    userName: string;
    message: string;
    createdAt: string;
}

export interface IChannel {
    name: string;
    id: string;
    messages: IMessage[];
}

export interface IChannelContext {
    channels: IChannel[];
    channel: IChannel | undefined;
    userName: string;

    createChannel: (name: string) => void;
    createMessage: (message: string) => void;
    login: (userName: string) => void;
    joinChannel: (channelId: string) => void;
}

export const ChannelContext = createContext<IChannelContext>({} as IChannelContext);

export const ChannelContextProvider = ({ children }: { children: React.ReactNode }) => {
    const socket = useRef<Socket | null>(null);
    const [userName, setUserName] = useState<string>("");
    const [channels, setChannels] = useState<IChannel[]>([]);
    const [channel, setChannel] = useState<IChannel>();

    const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL as string;

    // Conexão com Socket.IO
    useEffect(() => {
        socket.current = io(SOCKET_URL);

        // Recebe todos os canais
        socket.current.on("channels:get", (data: IChannel[]) => {
            setChannels(data);
        });

        // Recebe canal completo ao entrar
        socket.current.on("channel:get", (channelData: IChannel) => {
            setChannel(channelData);
        });

        // Recebe apenas a nova mensagem
        socket.current.on("message:new", (newMessage: IMessage) => {
            setChannel(prev =>
                prev
                    ? { ...prev, messages: [...prev.messages, newMessage] }
                    : prev
            );
        });

        // Cleanup
        return () => {
            socket.current?.disconnect();
        };
    }, []);

    // Funções do contexto
    const login = (user: string) => {
        setUserName(user);
        socket.current?.emit("user:login", user);
    };

    const createChannel = (channelName: string) => {
        socket.current?.emit("channel:create", channelName);
    };

    const joinChannel = (channelId: string) => {
        socket.current?.emit("channel:join", channelId);
    };

    const createMessage = (message: string) => {
        if (!channel) return;
        socket.current?.emit("message:create", {
            message,
            channelId: channel.id,
            userName,
        });
    };

    return (
        <ChannelContext.Provider
            value={{
                login,
                channels,
                channel,
                createChannel,
                createMessage,
                joinChannel,
                userName,
            }}
        >
            {children}
        </ChannelContext.Provider>
    );
};
