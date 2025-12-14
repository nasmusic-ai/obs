import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  Platform,
  Dimensions,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Camera, CameraType } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';

// Only import native module on mobile platforms
let ApiVideoLiveStreamView: any = null;
if (Platform.OS !== 'web') {
  try {
    const { ApiVideoLiveStreamView: LiveStreamView } = require('@api.video/react-native-livestream');
    ApiVideoLiveStreamView = LiveStreamView;
  } catch (error) {
    console.warn('RTMP streaming library not available:', error);
  }
}

const { width } = Dimensions.get('window');

// Resolution presets
const RESOLUTIONS = {
  '480p': { width: 640, height: 480, label: '480p' },
  '720p': { width: 1280, height: 720, label: '720p' },
  '1080p': { width: 1920, height: 1080, label: '1080p' },
};

const FPS_OPTIONS = [24, 30, 60];
const BITRATE_OPTIONS = ['Auto', '1000', '2500', '5000', '8000'];

export default function Index() {
  // Permissions
  const [cameraPermission, setCameraPermission] = useState<boolean | null>(null);
  const [micPermission, setMicPermission] = useState<boolean | null>(null);

  // Stream settings
  const [rtmpUrl, setRtmpUrl] = useState('');
  const [streamKey, setStreamKey] = useState('');
  const [resolution, setResolution] = useState<keyof typeof RESOLUTIONS>('720p');
  const [fps, setFps] = useState(30);
  const [bitrate, setBitrate] = useState('Auto');
  const [cameraType, setCameraType] = useState<CameraType>(CameraType.front);

  // Stream state
  const [isStreaming, setIsStreaming] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [streamDuration, setStreamDuration] = useState(0);
  const [connectionStatus, setConnectionStatus] = useState<'offline' | 'connecting' | 'live'>('offline');

  // Refs
  const liveStreamRef = useRef<any>(null);
  const timerInterval = useRef<NodeJS.Timeout | null>(null);

  // Request permissions on mount
  useEffect(() => {
    requestPermissions();
    return () => {
      if (timerInterval.current) {
        clearInterval(timerInterval.current);
      }
    };
  }, []);

  const requestPermissions = async () => {
    try {
      const cameraStatus = await Camera.requestCameraPermissionsAsync();
      const micStatus = await Camera.requestMicrophonePermissionsAsync();
      
      setCameraPermission(cameraStatus.status === 'granted');
      setMicPermission(micStatus.status === 'granted');

      if (cameraStatus.status !== 'granted' || micStatus.status !== 'granted') {
        Alert.alert(
          'Permissions Required',
          'Camera and Microphone permissions are required for livestreaming.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('Error requesting permissions:', error);
      Alert.alert('Error', 'Failed to request permissions');
    }
  };

  const startStreaming = async () => {
    if (!rtmpUrl || !streamKey) {
      Alert.alert('Missing Information', 'Please enter both RTMP URL and Stream Key');
      return;
    }

    if (!cameraPermission || !micPermission) {
      Alert.alert('Permissions Required', 'Camera and Microphone permissions are required');
      await requestPermissions();
      return;
    }

    try {
      setIsConnecting(true);
      setConnectionStatus('connecting');

      // Start streaming with api.video library
      if (liveStreamRef.current) {
        await liveStreamRef.current.startStreaming(streamKey, rtmpUrl);
        setIsStreaming(true);
        setConnectionStatus('live');
        setStreamDuration(0);

        // Start timer
        timerInterval.current = setInterval(() => {
          setStreamDuration(prev => prev + 1);
        }, 1000);

        Alert.alert('Success', 'Livestream started!');
      }
    } catch (error) {
      console.error('Error starting stream:', error);
      Alert.alert('Error', `Failed to start stream: ${error}`);
      setConnectionStatus('offline');
    } finally {
      setIsConnecting(false);
    }
  };

  const stopStreaming = async () => {
    try {
      if (liveStreamRef.current) {
        await liveStreamRef.current.stopStreaming();
      }

      setIsStreaming(false);
      setConnectionStatus('offline');
      setStreamDuration(0);

      if (timerInterval.current) {
        clearInterval(timerInterval.current);
        timerInterval.current = null;
      }

      Alert.alert('Success', 'Livestream stopped');
    } catch (error) {
      console.error('Error stopping stream:', error);
      Alert.alert('Error', 'Failed to stop stream');
    }
  };

  const toggleCamera = () => {
    if (liveStreamRef.current && !isStreaming) {
      setCameraType(current =>
        current === CameraType.back ? CameraType.front : CameraType.back
      );
    }
  };

  const formatDuration = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const testConnection = () => {
    if (!rtmpUrl || !streamKey) {
      Alert.alert('Missing Information', 'Please enter both RTMP URL and Stream Key');
      return;
    }

    Alert.alert(
      'Test Connection',
      'RTMP settings configured. Start streaming to test the connection.',
      [{ text: 'OK' }]
    );
  };

  // Show loading while checking permissions
  if (cameraPermission === null || micPermission === null) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF6B35" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  // Show permission denied screen
  if (!cameraPermission || !micPermission) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.permissionContainer}>
          <Ionicons name="videocam-off" size={80} color="#FF6B35" />
          <Text style={styles.permissionTitle}>Permissions Required</Text>
          <Text style={styles.permissionText}>
            Camera and Microphone access is required for livestreaming.
          </Text>
          <TouchableOpacity style={styles.primaryButton} onPress={requestPermissions}>
            <Text style={styles.primaryButtonText}>Grant Permissions</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>🍊 Orange Ai LIVE</Text>
          <View style={styles.statusBadge}>
            <View
              style={[
                styles.statusDot,
                connectionStatus === 'live' && styles.statusDotLive,
                connectionStatus === 'connecting' && styles.statusDotConnecting,
              ]}
            />
            <Text style={styles.statusText}>
              {connectionStatus === 'live' ? 'LIVE' : connectionStatus === 'connecting' ? 'Connecting...' : 'Offline'}
            </Text>
          </View>
        </View>

        {/* Camera Preview */}
        <View style={styles.cameraContainer}>
          {Platform.OS !== 'web' && ApiVideoLiveStreamView ? (
            <ApiVideoLiveStreamView
              ref={liveStreamRef}
              style={styles.camera}
              camera={cameraType === CameraType.front ? 'front' : 'back'}
              video={{
                fps: fps,
                resolution: resolution,
                bitrate: bitrate === 'Auto' ? undefined : parseInt(bitrate) * 1000,
              }}
              audio={{
                bitrate: 128000,
              }}
              isMuted={false}
              enablePinchedZoom={true}
            />
          ) : (
            <View style={[styles.camera, styles.webPlaceholder]}>
              <Ionicons name="phone-portrait-outline" size={60} color="#FF6B35" />
              <Text style={styles.webText}>📱 This app requires a physical device</Text>
              <Text style={[styles.webText, { fontSize: 12, marginTop: 8 }]}>
                Install Expo Go on your phone and scan the QR code
              </Text>
            </View>
          )}

          {/* Camera controls overlay */}
          {!isStreaming && (
            <TouchableOpacity style={styles.flipButton} onPress={toggleCamera}>
              <Ionicons name="camera-reverse" size={28} color="#fff" />
            </TouchableOpacity>
          )}

          {/* Live indicator and timer */}
          {isStreaming && (
            <View style={styles.liveOverlay}>
              <View style={styles.liveIndicator}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>LIVE</Text>
              </View>
              <Text style={styles.durationText}>{formatDuration(streamDuration)}</Text>
            </View>
          )}
        </View>

        {/* Stream Configuration */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Stream Configuration</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>RTMP Server URL</Text>
            <TextInput
              style={styles.input}
              placeholder="rtmp://live.example.com/live"
              placeholderTextColor="#666"
              value={rtmpUrl}
              onChangeText={setRtmpUrl}
              autoCapitalize="none"
              autoCorrect={false}
              editable={!isStreaming}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Stream Key</Text>
            <TextInput
              style={styles.input}
              placeholder="your-stream-key"
              placeholderTextColor="#666"
              value={streamKey}
              onChangeText={setStreamKey}
              autoCapitalize="none"
              autoCorrect={false}
              secureTextEntry
              editable={!isStreaming}
            />
          </View>
        </View>

        {/* Stream Quality Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quality Settings</Text>

          {/* Resolution */}
          <View style={styles.settingGroup}>
            <Text style={styles.label}>Resolution</Text>
            <View style={styles.optionsRow}>
              {Object.entries(RESOLUTIONS).map(([key, value]) => (
                <TouchableOpacity
                  key={key}
                  style={[
                    styles.optionButton,
                    resolution === key && styles.optionButtonActive,
                  ]}
                  onPress={() => !isStreaming && setResolution(key as keyof typeof RESOLUTIONS)}
                  disabled={isStreaming}
                >
                  <Text
                    style={[
                      styles.optionText,
                      resolution === key && styles.optionTextActive,
                    ]}
                  >
                    {value.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* FPS */}
          <View style={styles.settingGroup}>
            <Text style={styles.label}>Frame Rate (FPS)</Text>
            <View style={styles.optionsRow}>
              {FPS_OPTIONS.map(option => (
                <TouchableOpacity
                  key={option}
                  style={[
                    styles.optionButton,
                    fps === option && styles.optionButtonActive,
                  ]}
                  onPress={() => !isStreaming && setFps(option)}
                  disabled={isStreaming}
                >
                  <Text
                    style={[
                      styles.optionText,
                      fps === option && styles.optionTextActive,
                    ]}
                  >
                    {option}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Bitrate */}
          <View style={styles.settingGroup}>
            <Text style={styles.label}>Bitrate (kbps)</Text>
            <View style={styles.optionsRow}>
              {BITRATE_OPTIONS.map(option => (
                <TouchableOpacity
                  key={option}
                  style={[
                    styles.optionButton,
                    bitrate === option && styles.optionButtonActive,
                  ]}
                  onPress={() => !isStreaming && setBitrate(option)}
                  disabled={isStreaming}
                >
                  <Text
                    style={[
                      styles.optionText,
                      bitrate === option && styles.optionTextActive,
                    ]}
                  >
                    {option}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.section}>
          {!isStreaming ? (
            <>
              <TouchableOpacity
                style={[styles.primaryButton, isConnecting && styles.buttonDisabled]}
                onPress={startStreaming}
                disabled={isConnecting}
              >
                {isConnecting ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <>
                    <Ionicons name="videocam" size={24} color="#fff" style={styles.buttonIcon} />
                    <Text style={styles.primaryButtonText}>Start Stream</Text>
                  </>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={testConnection}
              >
                <Ionicons name="checkmark-circle-outline" size={24} color="#FF6B35" style={styles.buttonIcon} />
                <Text style={styles.secondaryButtonText}>Test Connection</Text>
              </TouchableOpacity>
            </>
          ) : (
            <TouchableOpacity
              style={styles.stopButton}
              onPress={stopStreaming}
            >
              <Ionicons name="stop-circle" size={24} color="#fff" style={styles.buttonIcon} />
              <Text style={styles.primaryButtonText}>Stop Stream</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Help Text */}
        <View style={styles.helpSection}>
          <Text style={styles.helpTitle}>Need RTMP Server Details?</Text>
          <Text style={styles.helpText}>
            • YouTube Live: Use your stream URL and key from YouTube Studio{'\n'}
            • Facebook Live: Get RTMP URL and stream key from Facebook Live Producer{'\n'}
            • Custom RTMP: Use any RTMP server URL with your stream key
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0c0c0c',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#0c0c0c',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#fff',
    marginTop: 16,
    fontSize: 16,
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  permissionTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 24,
    marginBottom: 12,
  },
  permissionText: {
    color: '#999',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  logo: {
    color: '#FF6B35',
    fontSize: 24,
    fontWeight: 'bold',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#666',
    marginRight: 6,
  },
  statusDotLive: {
    backgroundColor: '#00ff00',
  },
  statusDotConnecting: {
    backgroundColor: '#ffaa00',
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  cameraContainer: {
    width: '100%',
    aspectRatio: 9 / 16,
    backgroundColor: '#000',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 24,
    position: 'relative',
  },
  camera: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  webPlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
  },
  webText: {
    color: '#666',
    marginTop: 12,
    fontSize: 14,
  },
  flipButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  liveOverlay: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ff0000',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#fff',
    marginRight: 6,
  },
  liveText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  durationText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    color: '#999',
    fontSize: 14,
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    backgroundColor: '#1a1a1a',
    color: '#fff',
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  settingGroup: {
    marginBottom: 16,
  },
  optionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionButton: {
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#333',
    minWidth: 70,
    alignItems: 'center',
  },
  optionButtonActive: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  optionText: {
    color: '#999',
    fontSize: 14,
    fontWeight: '500',
  },
  optionTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  primaryButton: {
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  stopButton: {
    backgroundColor: '#ff3333',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FF6B35',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonIcon: {
    marginRight: 8,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButtonText: {
    color: '#FF6B35',
    fontSize: 16,
    fontWeight: 'bold',
  },
  helpSection: {
    backgroundColor: '#1a1a1a',
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
  },
  helpTitle: {
    color: '#FF6B35',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  helpText: {
    color: '#999',
    fontSize: 14,
    lineHeight: 22,
  },
});
