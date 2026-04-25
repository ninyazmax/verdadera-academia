import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  xp: number;
  level: number;
  achievements: string[];
  completedCourses: string[];
  completedLevels: Record<string, number[]>;
  createdAt: string;
  lastSeen: string;
}

interface UserState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  
  login: (user: User) => void;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  addXP: (amount: number) => void;
  addAchievement: (achievementId: string) => void;
  completeLevel: (courseKey: string, levelNumber: number) => void;
  setLoading: (loading: boolean) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: true,
      
      login: (user) => set({ user, isAuthenticated: true, isLoading: false }),
      
      logout: () => set({ user: null, isAuthenticated: false }),
      
      updateUser: (updates) => set((state) => ({
        user: state.user ? { ...state.user, ...updates } : null
      })),
      
      addXP: (amount) => {
        const user = get().user;
        if (!user) return;
        
        const newXP = user.xp + amount;
        const newLevel = Math.floor(newXP / 1000) + 1;
        
        set({
          user: {
            ...user,
            xp: newXP,
            level: newLevel
          }
        });
      },
      
      addAchievement: (achievementId) => {
        const user = get().user;
        if (!user || user.achievements.includes(achievementId)) return;
        
        set({
          user: {
            ...user,
            achievements: [...user.achievements, achievementId]
          }
        });
      },
      
      completeLevel: (courseKey, levelNumber) => {
        const user = get().user;
        if (!user) return;
        
        const completedLevels = user.completedLevels[courseKey] || [];
        if (completedLevels.includes(levelNumber)) return;
        
        set({
          user: {
            ...user,
            completedLevels: {
              ...user.completedLevels,
              [courseKey]: [...completedLevels, levelNumber]
            }
          }
        });
      },
      
      setLoading: (loading) => set({ isLoading: loading })
    }),
    {
      name: 'academia-user'
    }
  )
);

interface AppState {
  theme: 'dark' | 'light';
  background: string;
  soundEnabled: boolean;
  
  setTheme: (theme: 'dark' | 'light') => void;
  setBackground: (bg: string) => void;
  toggleSound: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'dark',
      background: 'default',
      soundEnabled: true,
      
      setTheme: (theme) => set({ theme }),
      setBackground: (background) => set({ background }),
      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled }))
    }),
    {
      name: 'academia-app'
    }
  )
);