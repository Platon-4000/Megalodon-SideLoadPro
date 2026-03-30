import AsyncStorage from '@react-native-async-storage/async-storage';
import { SideloadedApp } from './types';

const APPS_KEY = '@sideload_apps';

export const getApps = async (): Promise<SideloadedApp[]> => {
  try {
    const data = await AsyncStorage.getItem(APPS_KEY);
    let apps: SideloadedApp[] = [];
    
    if (!data) {
      apps = [
        {
          id: 'sideload-pro',
          name: 'Sideload Pro',
          bundleId: 'com.sideload.pro',
          version: '1.0.0',
          icon: 'https://cdn-icons-png.flaticon.com/512/5164/5164023.png',
          daysRemaining: 7,
          installDate: new Date().toISOString(),
          isSystem: true,
        }
      ];
      await saveApps(apps);
    } else {
      apps = JSON.parse(data);
    }

    // Recalculate days remaining based on current time
    const now = new Date();
    const updatedApps = apps.map(app => {
      const installDate = new Date(app.installDate);
      const diffTime = Math.abs(now.getTime() - installDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      const remaining = Math.max(0, 7 - (diffDays - 1)); // -1 because day 0 is 7
      return { ...app, daysRemaining: remaining };
    });

    return updatedApps;
  } catch (e) {
    return [];
  }
};

export const saveApps = async (apps: SideloadedApp[]) => {
  await AsyncStorage.setItem(APPS_KEY, JSON.stringify(apps));
};

export const refreshApp = async (id: string) => {
  const apps = await getApps();
  const updatedApps = apps.map(app => 
    app.id === id ? { ...app, daysRemaining: 7, installDate: new Date().toISOString() } : app
  );
  await saveApps(updatedApps);
  return updatedApps;
};
