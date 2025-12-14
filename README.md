# 🍊 Orange Ai LIVE - Mobile Livestreaming App

A lightweight mobile livestreaming application built with Expo React Native that allows you to stream camera, screen, and microphone audio to Facebook Live, YouTube Live, or any RTMP server.

## 🌟 Features

### 🎥 Core Streaming Capabilities
- **Front/Rear Camera Support** - Switch between device cameras
- **Microphone Audio** - Stream live audio with your video
- **RTMP Streaming** - Stream to any RTMP server
- **Hardware Acceleration** - H.264 video encoding with hardware support
- **AAC Audio Encoding** - High-quality audio at 44.1kHz/48kHz

### 🎚️ Stream Controls
- **Resolution Selector** - 480p, 720p, 1080p
- **Frame Rate Control** - 24, 30, 60 FPS
- **Bitrate Management** - Auto or manual bitrate selection
- **Live Status Indicators** - Real-time connection status
- **Stream Timer** - Track your live streaming duration

### 🔐 No Authentication Required
- ❌ No Facebook SDK
- ❌ No Google/YouTube OAuth
- ❌ No account system
- ✅ Simply paste your RTMP URL and Stream Key

### 📱 Supported Platforms
- iOS (physical devices recommended)
- Android (physical devices recommended)
- Web (limited - no camera streaming)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and Yarn
- Expo CLI
- Physical iOS or Android device (Expo Go app or custom development build)

### Installation

1. **Clone and Install Dependencies:**
   ```bash
   cd /app/frontend
   yarn install
   ```

2. **Start Development Server:**
   ```bash
   yarn start
   ```

3. **Run on Device:**
   - Scan QR code with Expo Go (iOS) or Camera app (Android)
   - Grant camera and microphone permissions
   - Configure RTMP settings
   - Start streaming!

### For Custom Development Builds

The app requires native modules for RTMP streaming. For production use:

```bash
# Install EAS CLI
npm install -g eas-cli

# Configure EAS
eas build:configure

# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android
```

## 📖 Documentation

See [RTMP_SETUP_GUIDE.md](./RTMP_SETUP_GUIDE.md) for detailed instructions on:
- Setting up YouTube Live streaming
- Setting up Facebook Live streaming
- Setting up Twitch streaming
- Configuring custom RTMP servers
- Running a test RTMP server
- Troubleshooting common issues

## 🎯 Usage

### 1. Configure RTMP Settings
Enter your RTMP server URL and stream key from your streaming platform:

**YouTube Live Example:**
```
RTMP URL: rtmp://a.rtmp.youtube.com/live2
Stream Key: [your-youtube-stream-key]
```

**Facebook Live Example:**
```
RTMP URL: rtmp://127.0.0.1:19350/rtmp/
Stream Key: [your-facebook-stream-key]
```

### 2. Adjust Quality Settings
- **Resolution:** Choose based on your internet speed
- **FPS:** 30 fps recommended for most use cases
- **Bitrate:** Use "Auto" for adaptive streaming

### 3. Start Streaming
- Tap "Test Connection" to verify settings
- Tap "Start Stream" to go live
- Monitor the LIVE indicator and duration timer

### 4. Stop Streaming
- Tap "Stop Stream" when finished

## 🛠️ Technical Stack

### Frontend
- **Framework:** Expo React Native 54
- **Language:** TypeScript
- **Navigation:** Expo Router (file-based routing)
- **UI Components:** React Native built-ins
- **Icons:** Expo Vector Icons

### Streaming Libraries
- **RTMP:** @api.video/react-native-livestream
- **Camera:** expo-camera
- **Audio:** expo-av
- **Development:** expo-dev-client

### Video Encoding
- **Video Codec:** H.264 (Baseline & Main profiles)
- **Audio Codec:** AAC-LC
- **Hardware Acceleration:** Enabled

## 📁 Project Structure

```
/app
├── frontend/
│   ├── app/
│   │   └── index.tsx          # Main livestream screen
│   ├── assets/                # Images and assets
│   ├── app.json               # Expo configuration
│   ├── package.json           # Dependencies
│   └── tsconfig.json          # TypeScript config
├── backend/
│   └── server.py              # FastAPI backend (optional)
├── RTMP_SETUP_GUIDE.md        # Detailed RTMP setup guide
└── README.md                  # This file
```

## ⚙️ Configuration

### Camera & Microphone Permissions

The app automatically requests permissions on first launch. Permissions are configured in `app.json`:

```json
{
  "ios": {
    "infoPlist": {
      "NSCameraUsageDescription": "Camera access for livestreaming",
      "NSMicrophoneUsageDescription": "Microphone access for audio"
    }
  },
  "android": {
    "permissions": [
      "CAMERA",
      "RECORD_AUDIO",
      "MODIFY_AUDIO_SETTINGS"
    ]
  }
}
```

### Encoder Settings

Default encoder configuration:
- **Video:** H.264, 720p @ 30fps, Auto bitrate
- **Audio:** AAC-LC, 48kHz, 128kbps, Stereo

Settings are configurable in the app UI.

## 🎨 UI Features

### Modern Dark Theme
- Professional dark interface
- Orange accent color (#FF6B35)
- High contrast for outdoor use
- Touch-optimized controls

### Real-time Indicators
- Live status badge with pulsing dot
- Stream duration timer (HH:MM:SS)
- Connection status (Offline/Connecting/Live)
- Visual feedback for all actions

### Responsive Layout
- Optimized for portrait orientation
- 9:16 camera preview ratio
- Scrollable content for all screen sizes
- Safe area support for notched devices

## 🐛 Troubleshooting

### App won't start
- Ensure all dependencies are installed: `yarn install`
- Clear Metro cache: `yarn start --clear`
- Restart Expo development server

### Camera not showing
- Grant camera permissions in device settings
- Ensure you're running on a physical device (cameras don't work in simulators)
- Restart the app after granting permissions

### Stream fails to start
- Verify RTMP URL and Stream Key are correct
- Check internet connection (minimum 3 Mbps upload recommended)
- Try "Test Connection" button first
- Lower resolution/bitrate for slower connections

### Stream quality issues
- Reduce resolution from 1080p to 720p
- Lower frame rate from 60 to 30 fps
- Use "Auto" bitrate setting
- Move closer to WiFi router

### Package version warnings
The warning about expected versions is normal when using Expo SDK. The app will work correctly with the installed versions.

## 📊 Performance Tips

### For Best Performance:
1. Use WiFi instead of mobile data
2. Close background apps
3. Keep device charged (streaming is battery-intensive)
4. Use rear camera for better video quality
5. Ensure good lighting

### Recommended Settings by Connection:
| Connection | Resolution | FPS | Bitrate |
|------------|-----------|-----|---------|
| Mobile 4G | 480p | 24 | 1000 kbps |
| WiFi Basic | 720p | 30 | 2500 kbps |
| WiFi Fast | 1080p | 30 | 5000 kbps |
| WiFi Pro | 1080p | 60 | 8000 kbps |

## 🔮 Future Enhancements

### Planned Features:
- [ ] Screen capture streaming
- [ ] System audio capture (Android)
- [ ] Stream overlays and text
- [ ] Multi-camera support
- [ ] Recording to device
- [ ] Stream health analytics
- [ ] Dropped frame counter
- [ ] Network quality indicator
- [ ] Landscape mode streaming
- [ ] SRT protocol support

## 🆘 Support

For detailed setup instructions and troubleshooting, see:
- [RTMP Setup Guide](./RTMP_SETUP_GUIDE.md)
- Check platform-specific streaming requirements
- Test with a local RTMP server first

## 🔗 Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [api.video Livestream Library](https://github.com/apivideo/api.video-reactnative-live-stream)
- [RTMP Specification](https://en.wikipedia.org/wiki/Real-Time_Messaging_Protocol)

---

**Built with ❤️ using Expo and React Native**

Stream anywhere, anytime! 🎥✨
