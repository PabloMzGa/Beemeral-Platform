"use client"
import React, { createContext, useContext, useState } from "react";



const isDraggingFile = createContext<IsDraggingContextType | undefined>(undefined);
  export const IsDraggingFileProvider = ({ children }: { children: React.ReactNode }) => {
    const [isDraggingState, setIsDraggingState] = useState( false);
;

    return (
        <isDraggingFile.Provider value={{isDraggingState: isDraggingState, setIsDraggingState: setIsDraggingState }}>
            {children}
        </isDraggingFile.Provider>
    );
};

export const useIsDragging = () => {
    const context = useContext(isDraggingFile);
    if (!context) {
        throw new Error('useIsDragging must be used within an IsDraggingProvider');
    }
    return context;
};

type IsDraggingContextType = {
    isDraggingState: boolean;
    setIsDraggingState: React.Dispatch<React.SetStateAction<boolean>>;
  };
