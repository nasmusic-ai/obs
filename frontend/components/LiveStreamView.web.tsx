import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface LiveStreamViewProps {
  style?: any;
  camera?: 'front' | 'back';
  video?: {
    fps: number;
    resolution: string;
    bitrate?: number;
  };
  audio?: {
    bitrate: number;
  };
  isMuted?: boolean;
  enablePinchedZoom?: boolean;
}

export const LiveStreamView = React.forwardRef((props: LiveStreamViewProps, ref: any) => {
  return (
    <View style={[props.style, styles.webPlaceholder]}>
      <Ionicons name="phone-portrait-outline" size={60} color="#FF6B35" />
      <Text style={styles.webText}>📱 This app requires a physical device</Text>
      <Text style={[styles.webText, { fontSize: 12, marginTop: 8 }]}>
        Install Expo Go on your phone and scan the QR code below
      </Text>
      <Text style={[styles.webText, { fontSize: 12, marginTop: 16, color: '#FF6B35' }]}>
        RTMP livestreaming only works on iOS and Android devices
      </Text>
    </View>
  );
});

const styles = StyleSheet.create({
  webPlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    padding: 32,
  },
  webText: {
    color: '#999',
    marginTop: 12,
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 16,
    lineHeight: 20,
  },
});
