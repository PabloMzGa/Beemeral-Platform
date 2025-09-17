"use client"
import React, { createContext, useContext, useState } from "react";

interface UserInfoContextType {
    userInfoState: UserInfoType;
    setUserInfoState: React.Dispatch<React.SetStateAction<UserInfoType>>;
  }



  const UserInfo = createContext<UserInfoContextType | undefined>(undefined);
  export const UserInfoProvider = ({ children }: { children: React.ReactNode }) => {
    const [userInfoState, setUserInfoState] = useState( {
        id: 0,
        email: "",
        username: "",
        tier: 0,
        assetCount: 0,
        projectCount: 0,
        isNewUser: false,
        storageUsed: BigInt(0),
    });

    return (
        <UserInfo.Provider value={{ userInfoState: userInfoState, setUserInfoState: setUserInfoState }}>
            {children}
        </UserInfo.Provider>
    );
};

export const useUserInfo = () => {
    const context = useContext(UserInfo);
    if (!context) {
        throw new Error('useUserInfo must be used within an UserInfoProvider');
    }
    return context;
};

export interface UserInfoType {
    id: number;
    email: string;
    username: string;
    tier: number;
    assetCount: number;
    projectCount: number;
    isNewUser: boolean;
    storageUsed: bigint;
  }
