# 🚀 Orange Ai LIVE - Quick Start Guide

## Get Started in 5 Minutes!

### Step 1: Install Expo Go on Your Phone

**iOS:**
- Open App Store
- Search "Expo Go"
- Install the app

**Android:**
- Open Google Play Store
- Search "Expo Go"
- Install the app

---

### Step 2: Start the Development Server

```bash
cd /app/frontend
yarn start
```

A QR code will appear in your terminal.

---

### Step 3: Connect Your Phone

**iOS:**
1. Open your iPhone Camera app
2. Point it at the QR code
3. Tap the notification that appears
4. Expo Go will open automatically

**Android:**
1. Open the Expo Go app
2. Tap "Scan QR Code"
3. Point your camera at the QR code
4. The app will load automatically

---

### Step 4: Grant Permissions

When the app opens:
1. Tap "Grant Permissions"
2. Allow Camera access
3. Allow Microphone access

---

### Step 5: Get Your RTMP Credentials

#### For YouTube Live:
1. Go to [YouTube Studio](https://studio.youtube.com)
2. Click "Go Live" in the top right
3. Select "Stream" from the left menu
4. Copy your Stream URL and Stream Key

#### For Facebook Live:
1. Go to [Facebook Live Producer](https://www.facebook.com/live/producer)
2. Click "Go Live"
3. Select "Streaming Software"
4. Copy the Server URL and Stream Key

#### For Twitch:
1. Go to [Twitch Dashboard](https://dashboard.twitch.tv/)
2. Navigate to Settings → Stream
3. Copy your Primary Stream Key
4. Use URL: `rtmp://live.twitch.tv/app/`

---

### Step 6: Configure and Stream

1. **Enter RTMP URL** - Paste your stream server URL
2. **Enter Stream Key** - Paste your stream key (keep it secret!)
3. **Choose Quality:**
   - Resolution: 720p (recommended)
   - FPS: 30 (recommended)
   - Bitrate: Auto (recommended)
4. **Flip Camera** (optional) - Tap the camera icon to switch front/rear
5. **Test Connection** - Tap to verify settings
6. **Start Stream** - Tap to go live!

---

## 🎯 Recommended Settings for Beginners

### For Good WiFi (10+ Mbps):
- **Resolution:** 720p
- **FPS:** 30
- **Bitrate:** Auto or 2500 kbps

### For Mobile Data or Slower WiFi:
- **Resolution:** 480p
- **FPS:** 24
- **Bitrate:** 1000 kbps

### For High Quality (20+ Mbps):
- **Resolution:** 1080p
- **FPS:** 60
- **Bitrate:** Auto or 5000 kbps

---

## ⚠️ Important Notes

### Web Preview Limitations:
- The web preview shows UI only
- **Camera streaming requires a physical device**
- Always test on your phone for actual streaming

### Internet Connection:
- **WiFi is strongly recommended**
- Minimum 3 Mbps upload speed required
- Test your speed at [speedtest.net](https://www.speedtest.net/)

### Battery & Performance:
- Livestreaming drains battery quickly
- Keep device charged or use power bank
- Close other apps for best performance

### Privacy & Security:
- **Never share your Stream Key** with anyone
- Treat it like a password
- Rotate keys regularly on your platform

---

## 🐛 Quick Troubleshooting

### "App won't load on phone"
- Make sure phone and computer are on the same WiFi
- Restart the Expo development server
- Update Expo Go app to latest version

### "Camera shows black screen"
- Grant camera permissions in device settings
- Close other apps using the camera
- Restart the Orange Ai LIVE app

### "Stream won't start"
- Double-check RTMP URL and Stream Key
- Verify internet connection
- Try "Test Connection" first
- Lower quality settings if connection is slow

### "Stream is laggy or buffers"
- Switch to WiFi if on mobile data
- Lower resolution to 480p
- Reduce FPS to 24
- Move closer to WiFi router

---

## 📱 Best Practices

1. **Test Before Going Live:** Always do a private test first
2. **Check Your Setup:** Verify audio and video before streaming publicly
3. **Good Lighting:** Position yourself facing a light source
4. **Stable Mount:** Use a phone stand or tripod
5. **Monitor Stream:** Watch on another device to check quality
6. **Engage Viewers:** Read and respond to comments
7. **Plan Content:** Have a rough outline of what you'll stream
8. **Save Bandwidth:** Close other apps and devices using WiFi

---

## 🎥 Your First Stream Checklist

Before you go live:
- [ ] Device is fully charged or plugged in
- [ ] WiFi connection is stable (test speed)
- [ ] Camera and microphone permissions granted
- [ ] RTMP credentials are correct
- [ ] Did a private test stream
- [ ] Lighting is good
- [ ] Phone is stable (mounted or held firmly)
- [ ] Notified followers you're going live
- [ ] Prepared content or talking points

---

## 🆘 Need More Help?

- **Full Setup Guide:** See [RTMP_SETUP_GUIDE.md](./RTMP_SETUP_GUIDE.md)
- **Deployment Info:** See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
- **Technical Details:** See [README.md](./README.md)

---

## 🎉 You're Ready!

You now have everything you need to start livestreaming from your phone to YouTube, Facebook, Twitch, or any RTMP server!

**Happy Streaming! 🎥✨**

---

### Quick Reference Card

```
┌─────────────────────────────────────┐
│     ORANGE AI LIVE QUICK REF        │
├─────────────────────────────────────┤
│ YouTube RTMP:                       │
│ rtmp://a.rtmp.youtube.com/live2     │
│                                     │
│ Facebook RTMP:                      │
│ rtmp://127.0.0.1:19350/rtmp/        │
│                                     │
│ Twitch RTMP:                        │
│ rtmp://live.twitch.tv/app/          │
│                                     │
│ Recommended Settings:               │
│ • 720p @ 30fps                      │
│ • Bitrate: Auto                     │
│ • WiFi Connection                   │
│                                     │
│ Min Upload Speed: 3 Mbps            │
└─────────────────────────────────────┘
```
