import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { SideloadedApp } from '../lib/types';
import { RefreshCw } from 'lucide-react-native';

interface AppCardProps {
  app: SideloadedApp;
  onRefresh: () => void;
}

export default function AppCard({ app, onRefresh }: AppCardProps) {
  const progress = (app.daysRemaining / 7) * 100;
  const isLow = app.daysRemaining <= 2;

  return (
    <View style={styles.container}>
      <Image source={{ uri: app.icon }} style={styles.icon} />
      <View style={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.name}>{app.name}</Text>
            <Text style={styles.bundleId}>{app.bundleId}</Text>
          </View>
          <TouchableOpacity onPress={onRefresh} style={styles.refreshIcon}>
            <RefreshCw size={18} color="#007AFF" />
          </TouchableOpacity>
        </View>
        
        <View style={styles.expiryContainer}>
          <View style={styles.progressBarBg}>
            <View 
              style={[
                styles.progressBarFill, 
                { width: `${progress}%`, backgroundColor: isLow ? '#FF3B30' : '#34C759' }
              ]} 
            />
          </View>
          <Text style={[styles.expiryText, isLow && styles.expiryTextLow]}>
            {app.daysRemaining} days remaining
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  icon: {
    width: 60,
    height: 60,
    borderRadius: 12,
    marginRight: 16,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#000',
  },
  bundleId: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 2,
  },
  refreshIcon: {
    padding: 4,
  },
  expiryContainer: {
    marginTop: 12,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: '#E5E5EA',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  expiryText: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 6,
    fontWeight: '500',
  },
  expiryTextLow: {
    color: '#FF3B30',
  }
});
