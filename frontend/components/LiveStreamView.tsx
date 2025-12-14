import React from 'react';
import { Platform, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Platform-specific LiveStream component
let NativeLiveStreamView: any = null;

if (Platform.OS !== 'web') {
  try {
    const { ApiVideoLiveStreamView } = require('@api.video/react-native-livestream');
    NativeLiveStreamView = ApiVideoLiveStreamView;
  } catch (error) {
    console.warn('RTMP streaming library not available:', error);
  }
}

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
  if (Platform.OS === 'web' || !NativeLiveStreamView) {
    return (
      <View style={[props.style, styles.webPlaceholder]}>
        <Ionicons name="phone-portrait-outline" size={60} color="#FF6B35" />
        <Text style={styles.webText}>📱 This app requires a physical device</Text>
        <Text style={[styles.webText, { fontSize: 12, marginTop: 8 }]}>
          Install Expo Go on your phone and scan the QR code
        </Text>
      </View>
    );
  }

  return <NativeLiveStreamView ref={ref} {...props} />;
});

const styles = StyleSheet.create({
  webPlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
  },
  webText: {
    color: '#999',
    marginTop: 12,
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 32,
  },
});
