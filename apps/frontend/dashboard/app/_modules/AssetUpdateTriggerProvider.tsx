
"use client"
import React, { createContext, useContext, useState } from "react";
  

  
const AssetUpdateTrigger = createContext<AssetUpdateType | undefined>(undefined);
  export const AssetUpdateTriggerProvider = ({ children }: { children: React.ReactNode }) => {
    const [assetUpdateTrigger, setAssetUpdateTrigger] = useState<AssetUpdate>({
        trigger: false,
        updateType: AssetUpdateEnum.NULL
        }
     )
;

    return (
        <AssetUpdateTrigger.Provider value={{assetUpdateTrigger: assetUpdateTrigger, setAssetUpdateTrigger: setAssetUpdateTrigger }}>
            {children}
        </AssetUpdateTrigger.Provider>
    );
};

export const useAssetUpdateTrigger = () => {
    const context = useContext(AssetUpdateTrigger);
    if (!context) {
        throw new Error('useIsDragging must be used within an AssetUpdateTriggerProvider');
    }
    return context;
};

type AssetUpdateType = {
    assetUpdateTrigger: AssetUpdate;
    setAssetUpdateTrigger: Function;
  };

type AssetUpdate ={
    trigger: boolean;
    updateType : AssetUpdateEnum
}

export enum AssetUpdateEnum {
    NULL= "NULL",
    UPLOAD = "UPLOAD",
    DELETE= "DELETE",
}