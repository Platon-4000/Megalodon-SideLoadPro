import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, RefreshControl, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RefreshCw, Plus } from 'lucide-react-native';
import { getApps, refreshApp, saveApps } from '../lib/storage';
import { SideloadedApp } from '../lib/types';
import AppCard from '../components/AppCard';
import Animated, { FadeInUp } from 'react-native-reanimated';

export default function DashboardScreen() {
  const [apps, setApps] = useState<SideloadedApp[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [isSigning, setIsSigning] = useState(false);

  const loadApps = useCallback(async () => {
    const data = await getApps();
    setApps(data);
  }, []);

  useEffect(() => {
    loadApps();
  }, [loadApps]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadApps();
    setRefreshing(false);
  };

  const handleRefreshAll = async () => {
    setIsSigning(true);
    // Simulate signing process
    setTimeout(async () => {
      const updatedApps = apps.map(app => ({
        ...app,
        daysRemaining: 7,
        installDate: new Date().toISOString()
      }));
      await saveApps(updatedApps);
      setApps(updatedApps);
      setIsSigning(false);
      Alert.alert('Success', 'All apps have been resigned for 7 more days.');
    }, 2000);
  };

  const handleRefreshSingle = async (id: string) => {
    const updated = await refreshApp(id);
    setApps(updated);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>My Apps</Text>
          <Text style={styles.subtitle}>{apps.length} apps installed</Text>
        </View>
        <TouchableOpacity 
          style={[styles.refreshButton, isSigning && styles.disabledButton]} 
          onPress={handleRefreshAll}
          disabled={isSigning}
        >
          {isSigning ? (
            <RefreshCw size={20} color="#fff" style={styles.spinning} />
          ) : (
            <Text style={styles.refreshButtonText}>Refresh All</Text>
          )}
        </TouchableOpacity>
      </View>

      <FlatList
        data={apps}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        renderItem={({ item, index }) => (
          <Animated.View entering={FadeInUp.delay(index * 100)}>
            <AppCard 
              app={item} 
              onRefresh={() => handleRefreshSingle(item.id)} 
            />
          </Animated.View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No apps sideloaded yet.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
  },
  subtitle: {
    fontSize: 14,
    color: '#8E8E93',
  },
  refreshButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 100,
  },
  disabledButton: {
    backgroundColor: '#A2CFFE',
  },
  refreshButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  listContent: {
    padding: 16,
  },
  emptyState: {
    marginTop: 100,
    alignItems: 'center',
  },
  emptyText: {
    color: '#8E8E93',
    fontSize: 16,
  },
  spinning: {
    // We would use reanimated for actual spinning, 
    // but for now we just show the icon
  }
});
