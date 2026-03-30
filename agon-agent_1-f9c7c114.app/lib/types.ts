export interface SideloadedApp {
  id: string;
  name: string;
  bundleId: string;
  version: string;
  icon: string;
  daysRemaining: number;
  installDate: string;
  isSystem?: boolean;
}

export interface AppSource {
  id: string;
  name: string;
  description: string;
  icon: string;
  apps: SideloadedApp[];
}
