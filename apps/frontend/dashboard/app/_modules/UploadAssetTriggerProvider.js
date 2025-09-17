"use client"
import React, { createContext, useContext, useState } from "react";

const UploadAssetTrigger = createContext();

export const UploadAssetTriggerProvider = ({ children }) => {
    const [uploadAssetTrigger, setUploadAssetTrigger] = useState(false);

    return (
        <UploadAssetTrigger.Provider value={{ uploadAssetTrigger: uploadAssetTrigger, setUploadAssetTrigger: setUploadAssetTrigger }}>
            {children}
        </UploadAssetTrigger.Provider>
    );
}

export const useUploadAssetTrigger = () => {
    const context = useContext(UploadAssetTrigger);
    if (!context) {
        throw new Error('useUserInfo must be used within an UploadAssetTriggerProvider');
    }
    return context;
};
