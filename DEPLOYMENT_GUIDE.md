# Orange Ai LIVE - Deployment & Testing Guide

## 🚀 Quick Start Guide

### For Developers

The Orange Ai LIVE app is built with Expo and requires physical iOS or Android devices for full functionality since RTMP streaming depends on native camera and audio modules.

---

## 📱 Testing on Physical Devices

### Option 1: Expo Go (Easiest - For Testing)

1. **Install Expo Go App:**
   - iOS: Download from [App Store](https://apps.apple.com/app/expo-go/id982107779)
   - Android: Download from [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. **Get QR Code:**
   ```bash
   cd /app/frontend
   yarn start
   ```
   A QR code will be displayed in the terminal

3. **Scan & Run:**
   - iOS: Open Camera app and scan the QR code
   - Android: Open Expo Go app and scan the QR code

4. **Grant Permissions:**
   - Allow camera access when prompted
   - Allow microphone access when prompted

5. **Start Streaming:**
   - Enter your RTMP URL and Stream Key
   - Configure quality settings
   - Tap "Start Stream"

**Note:** Expo Go has limitations with some native modules. For production apps, use custom development builds (Option 2).

---

### Option 2: Custom Development Build (Recommended for Production)

For full native functionality and production deployment:

#### Install EAS CLI
```bash
npm install -g eas-cli
```

#### Login to Expo Account
```bash
eas login
```

#### Configure Build
```bash
cd /app/frontend
eas build:configure
```

#### Build for iOS
```bash
eas build --platform ios --profile development
```

#### Build for Android
```bash
eas build --platform android --profile development
```

#### Install on Device
- iOS: Download the .ipa file and install via TestFlight or Xcode
- Android: Download the .apk file and install directly

---

## 🌐 Web Preview Limitations

The web preview at `https://[your-subdomain].preview.emergentagent.com` shows the UI but **cannot access camera/microphone** because:

1. RTMP streaming requires native modules (@api.video/react-native-livestream)
2. Camera and microphone APIs work differently on web vs native
3. The app is designed for native mobile devices

**Web preview is useful for:**
- Reviewing the UI layout
- Testing input forms
- Checking navigation
- Demonstrating the interface to stakeholders

**For actual streaming, you must use a physical device!**

---

## 🔧 Development Workflow

### Running the Development Server

```bash
cd /app/frontend
yarn start
```

This starts the Metro bundler and generates:
- QR code for mobile testing
- Web preview URL (limited functionality)
- Connection instructions

### Clearing Cache (if needed)

```bash
cd /app/frontend
rm -rf .metro-cache
yarn start --clear
```

### Restarting Services

```bash
# Restart Expo service
sudo supervisorctl restart expo

# Check service status
sudo supervisorctl status expo
```

---

## 📦 Building for Production

### iOS App Store

1. **Create Production Build:**
   ```bash
   eas build --platform ios --profile production
   ```

2. **Submit to App Store:**
   ```bash
   eas submit --platform ios
   ```

3. **Requirements:**
   - Apple Developer Account ($99/year)
   - App Store Connect setup
   - Proper app icons and screenshots
   - Privacy policy URL
   - App Store description

### Android Play Store

1. **Create Production Build:**
   ```bash
   eas build --platform android --profile production
   ```

2. **Submit to Play Store:**
   ```bash
   eas submit --platform android
   ```

3. **Requirements:**
   - Google Play Developer Account ($25 one-time)
   - Play Console setup
   - Proper app icons and screenshots
   - Privacy policy URL
   - Play Store description

---

## 🧪 Testing Checklist

### Before Testing:

- [ ] Have RTMP server credentials ready (YouTube Live, Facebook Live, or custom)
- [ ] Device has stable WiFi connection (minimum 3 Mbps upload)
- [ ] Device has sufficient battery (>50% recommended)
- [ ] Camera and microphone are not being used by other apps

### Basic Functionality Test:

- [ ] App launches successfully
- [ ] Permission dialogs appear
- [ ] Camera preview shows correctly
- [ ] Can flip between front/rear cameras
- [ ] RTMP URL and Stream Key can be entered
- [ ] Quality settings can be changed (480p/720p/1080p)
- [ ] FPS settings can be changed (24/30/60)
- [ ] Bitrate settings can be changed

### Streaming Test:

- [ ] "Test Connection" button provides feedback
- [ ] "Start Stream" initiates connection
- [ ] LIVE indicator appears when streaming
- [ ] Duration timer counts up
- [ ] Stream is visible on platform (YouTube/Facebook)
- [ ] Audio is transmitted correctly
- [ ] Video quality matches settings
- [ ] "Stop Stream" ends the stream properly

### Error Handling Test:

- [ ] Invalid RTMP URL shows error
- [ ] Missing Stream Key shows alert
- [ ] No internet connection is handled gracefully
- [ ] Permission denial shows appropriate message
- [ ] Stream disconnection attempts reconnection

---

## 🐛 Common Development Issues

### Issue: "Expo Go app shows error"
**Solution:**
- Make sure Expo Go is updated to the latest version
- Restart the Metro bundler
- Clear Metro cache: `yarn start --clear`

### Issue: "Camera not showing"
**Solution:**
- Check device permissions in Settings
- Restart the app
- Ensure no other app is using the camera

### Issue: "Module not found" errors
**Solution:**
```bash
cd /app/frontend
rm -rf node_modules
yarn install
```

### Issue: "Web preview doesn't work"
**Solution:**
- This is expected! RTMP streaming only works on physical devices
- Use Expo Go on a phone for testing

### Issue: "Build fails with native module error"
**Solution:**
- Make sure you're using `eas build` for custom native modules
- Expo Go has limited native module support
- Use development builds or production builds

---

## 📊 Performance Optimization

### For Best Streaming Quality:

1. **Network:**
   - Use WiFi instead of mobile data
   - Position close to router
   - Minimum 3 Mbps upload speed
   - Test speed with speedtest.net

2. **Device:**
   - Close background apps
   - Keep device charged
   - Avoid overheating (use fan if needed)
   - Use latest iOS/Android version

3. **Stream Settings:**
   - Start with 720p @ 30fps
   - Use Auto bitrate for adaptive streaming
   - Lower settings if experiencing lag
   - Monitor dropped frames

4. **Environment:**
   - Good lighting improves video quality
   - Reduce background noise for better audio
   - Use external microphone if available
   - Stable phone mount recommended

---

## 🔐 Security & Privacy

### API Keys & Credentials:

- **Never commit** RTMP URLs or Stream Keys to version control
- **Never share** your Stream Keys publicly
- **Rotate keys** regularly on your streaming platform
- **Use environment variables** for any sensitive data

### User Privacy:

- App does not store credentials
- No user data is collected
- No analytics or tracking
- All streaming is direct to your RTMP server

### Platform Guidelines:

- Follow YouTube's Community Guidelines
- Follow Facebook's Live Policies
- Follow Twitch's Terms of Service
- Respect copyright and content policies

---

## 📝 Release Checklist

Before releasing to users:

- [ ] All features tested on iOS
- [ ] All features tested on Android
- [ ] App icons are correct (all sizes)
- [ ] Splash screen displays properly
- [ ] App name and bundle ID are correct
- [ ] Version number is updated
- [ ] Privacy policy is published
- [ ] Terms of service are published
- [ ] App Store/Play Store descriptions are ready
- [ ] Screenshots are prepared (multiple device sizes)
- [ ] Beta testing completed
- [ ] Crash reporting is configured
- [ ] Analytics (if any) are configured
- [ ] Customer support contact is available

---

## 🆘 Support Resources

### Expo Documentation:
- [Expo Docs](https://docs.expo.dev/)
- [EAS Build](https://docs.expo.dev/build/introduction/)
- [EAS Submit](https://docs.expo.dev/submit/introduction/)

### RTMP Resources:
- [YouTube Live Dashboard](https://studio.youtube.com/channel/UC/livestreaming)
- [Facebook Live Producer](https://www.facebook.com/live/producer)
- [Twitch Dashboard](https://dashboard.twitch.tv/)

### React Native:
- [React Native Docs](https://reactnative.dev/)
- [Expo Camera](https://docs.expo.dev/versions/latest/sdk/camera/)
- [Expo AV](https://docs.expo.dev/versions/latest/sdk/av/)

---

## 💡 Tips for First-Time Streamers

1. **Test First:** Always do a private test stream before going live publicly
2. **Check Audio:** Speak into the microphone and verify audio on your stream
3. **Monitor Quality:** Watch your own stream on another device to check quality
4. **Have Backup:** Keep mobile data as backup if WiFi fails
5. **Engage:** Interact with viewers through comments (on a second device)
6. **Plan Content:** Have a streaming plan or outline
7. **Promote:** Announce your stream in advance on social media
8. **Review:** Watch your stream recording to improve next time

---

## 🎯 Production Deployment Summary

For deploying Orange Ai LIVE to production:

1. **Build:** Use EAS Build to create production builds
2. **Test:** Thoroughly test on multiple devices
3. **Submit:** Submit to App Store and Play Store
4. **Monitor:** Track crashes and user feedback
5. **Update:** Regular updates for features and fixes
6. **Support:** Provide help documentation and support

---

Happy Streaming! 🎥✨

For questions or issues, refer to the [RTMP Setup Guide](./RTMP_SETUP_GUIDE.md) or [README](./README.md).
