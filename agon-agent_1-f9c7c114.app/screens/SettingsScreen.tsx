import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Shield, Bell, HardDrive, Info, ChevronRight, LogOut } from 'lucide-react-native';

export default function SettingsScreen() {
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [appleId, setAppleId] = useState('user@example.com');
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: () => setIsLoggedIn(false) }
    ]);
  };

  const handleLogin = () => {
    if (!appleId) return;
    setIsLoggedIn(true);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ACCOUNT</Text>
          {isLoggedIn ? (
            <View style={styles.card}>
              <View style={styles.accountItem}>
                <View style={styles.iconContainer}>
                  <User size={20} color="#fff" />
                </View>
                <View style={styles.accountInfo}>
                  <Text style={styles.accountLabel}>Apple ID</Text>
                  <Text style={styles.accountValue}>{appleId}</Text>
                </View>
                <TouchableOpacity onPress={handleLogout}>
                  <LogOut size={20} color="#FF3B30" />
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={styles.card}>
              <View style={styles.loginForm}>
                <TextInput
                  style={styles.input}
                  placeholder="Apple ID"
                  value={appleId}
                  onChangeText={setAppleId}
                  autoCapitalize="none"
                />
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  secureTextEntry
                />
                <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
                  <Text style={styles.loginButtonText}>Sign In</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>AUTOMATION</Text>
          <View style={styles.card}>
            <View style={styles.settingItem}>
              <View style={styles.settingLabelContainer}>
                <Shield size={20} color="#007AFF" style={styles.settingIcon} />
                <Text style={styles.settingLabel}>Background Refresh</Text>
              </View>
              <Switch 
                value={autoRefresh} 
                onValueChange={setAutoRefresh}
                trackColor={{ false: '#D1D1D6', true: '#34C759' }}
              />
            </View>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLabelContainer}>
                <Bell size={20} color="#FF9500" style={styles.settingIcon} />
                <Text style={styles.settingLabel}>Notifications</Text>
              </View>
              <ChevronRight size={20} color="#C7C7CC" />
            </TouchableOpacity>
          </View>
          <Text style={styles.footerText}>
            When enabled, Sideload Pro will automatically refresh your apps in the background when your device is on the same Wi-Fi network as your server.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>SYSTEM</Text>
          <View style={styles.card}>
            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLabelContainer}>
                <HardDrive size={20} color="#5856D6" style={styles.settingIcon} />
                <Text style={styles.settingLabel}>Clear Cache</Text>
              </View>
              <Text style={styles.settingValue}>124 MB</Text>
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLabelContainer}>
                <Info size={20} color="#8E8E93" style={styles.settingIcon} />
                <Text style={styles.settingLabel}>About Sideload Pro</Text>
              </View>
              <Text style={styles.settingValue}>v1.0.0</Text>
            </TouchableOpacity>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 13,
    color: '#8E8E93',
    marginBottom: 8,
    marginLeft: 16,
    fontWeight: '500',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
  },
  accountItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  accountInfo: {
    flex: 1,
  },
  accountLabel: {
    fontSize: 12,
    color: '#8E8E93',
  },
  accountValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  settingLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingIcon: {
    marginRight: 12,
  },
  settingLabel: {
    fontSize: 17,
    color: '#000',
  },
  settingValue: {
    fontSize: 17,
    color: '#8E8E93',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E5EA',
    marginLeft: 48,
  },
  footerText: {
    fontSize: 13,
    color: '#8E8E93',
    marginTop: 8,
    paddingHorizontal: 16,
    lineHeight: 18,
  },
  loginForm: {
    padding: 16,
  },
  input: {
    height: 44,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 12,
    fontSize: 16,
  },
  loginButton: {
    backgroundColor: '#007AFF',
    height: 44,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  }
});
