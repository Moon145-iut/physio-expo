import React, { createContext, useContext, useState } from 'react';

export type PainArea = 'knee' | 'shoulder' | 'back' | 'lower_back' | 'general';

export interface UserProfile {
  phone?: string;
  age?: number;
  painAreas: PainArea[];
}

interface UserContextProps {
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
}

export const UserContext = createContext<UserContextProps>({
  profile: { painAreas: [] },
  setProfile: () => {},
});

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile>({ painAreas: [] });
  return <UserContext.Provider value={{ profile, setProfile }}>{children}</UserContext.Provider>;
};

export const useUser = () => useContext(UserContext);