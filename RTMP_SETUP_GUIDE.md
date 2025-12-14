# Orange Ai LIVE - RTMP Setup Guide

## 📱 Overview
Orange Ai LIVE is a mobile livestreaming application that allows you to stream from your device camera and microphone to any RTMP server, including YouTube Live, Facebook Live, or custom RTMP endpoints.

---

## 🚀 Quick Start

### Requirements
- Physical iOS or Android device (recommended for best performance)
- Active internet connection
- RTMP server credentials (stream URL and key)

### Installation
1. Download the app on your device using Expo Go
2. Grant camera and microphone permissions when prompted
3. Configure your RTMP settings
4. Start streaming!

---

## 🎥 Platform-Specific RTMP Setup

### YouTube Live

1. **Get Your RTMP Credentials:**
   - Go to [YouTube Studio](https://studio.youtube.com)
   - Click "Go Live" in the top right
   - Select "Stream" from the left menu
   - Copy your **Stream URL** and **Stream Key**

2. **YouTube RTMP Details:**
   ```
   RTMP URL: rtmp://a.rtmp.youtube.com/live2
   Stream Key: [Your unique stream key from YouTube Studio]
   ```

3. **Recommended Settings for YouTube:**
   - Resolution: 1080p or 720p
   - FPS: 30 or 60
   - Bitrate: 5000 kbps (1080p) or 2500 kbps (720p)

4. **Important Notes:**
   - First-time streamers need to verify their channel (24-hour wait)
   - Make sure your channel is eligible for live streaming
   - Set your stream privacy (Public, Unlisted, or Private) in YouTube Studio

---

### Facebook Live

1. **Get Your RTMP Credentials:**
   - Go to [Facebook Live Producer](https://www.facebook.com/live/producer)
   - Click "Go Live" 
   - Select "Streaming Software"
   - Copy the **Server URL** and **Stream Key**

2. **Facebook RTMP Details:**
   ```
   RTMP URL: rtmps://live-api-s.facebook.com:443/rtmp/
   Stream Key: [Your unique stream key from Facebook]
   ```
   
   Note: Use `rtmps://` (RTMP over SSL) for Facebook. If your app doesn't support RTMPS, use:
   ```
   RTMP URL: rtmp://127.0.0.1:19350/rtmp/
   ```

3. **Recommended Settings for Facebook:**
   - Resolution: 720p (1280x720)
   - FPS: 30
   - Bitrate: 2500-5000 kbps

4. **Important Notes:**
   - You can stream to your Timeline, Page, or Group
   - Set privacy before going live
   - Facebook recommends 720p at 30 fps for optimal quality

---

### Twitch

1. **Get Your RTMP Credentials:**
   - Go to [Twitch Dashboard](https://dashboard.twitch.tv/)
   - Navigate to Settings → Stream
   - Copy your **Primary Stream Key**

2. **Twitch RTMP Details:**
   ```
   RTMP URL: rtmp://live.twitch.tv/app/
   Stream Key: [Your stream key from Twitch Dashboard]
   ```

3. **Recommended Settings for Twitch:**
   - Resolution: 1080p or 720p
   - FPS: 30 or 60
   - Bitrate: 4500-6000 kbps (1080p 60fps) or 2500-4000 kbps (720p 30fps)

---

### Custom RTMP Server

If you're running your own RTMP server (like Nginx-RTMP or Node-Media-Server):

```
RTMP URL: rtmp://your-server-ip:1935/live
Stream Key: your-custom-stream-key
```

**Example with Local RTMP Server:**
```
RTMP URL: rtmp://192.168.1.100:1935/live
Stream Key: mystream
```

---

## 🔧 Setting Up a Test RTMP Server (Optional)

### Option 1: Using Docker + Nginx-RTMP

1. **Install Docker** on your computer

2. **Run RTMP Server:**
   ```bash
   docker run -d -p 1935:1935 --name rtmp-server tiangolo/nginx-rtmp
   ```

3. **Use these credentials in the app:**
   ```
   RTMP URL: rtmp://YOUR_COMPUTER_IP:1935/live
   Stream Key: test
   ```

4. **Watch the stream:**
   - Install VLC Media Player
   - Open Network Stream: `rtmp://YOUR_COMPUTER_IP:1935/live/test`

### Option 2: Using Node-Media-Server

1. **Install Node.js** on your computer

2. **Install Node-Media-Server:**
   ```bash
   npm install -g node-media-server
   ```

3. **Create config file** `nms-config.js`:
   ```javascript
   const NodeMediaServer = require('node-media-server');

   const config = {
     rtmp: {
       port: 1935,
       chunk_size: 60000,
       gop_cache: true,
       ping: 30,
       ping_timeout: 60
     },
     http: {
       port: 8000,
       allow_origin: '*'
     }
   };

   var nms = new NodeMediaServer(config)
   nms.run();
   ```

4. **Run the server:**
   ```bash
   node nms-config.js
   ```

5. **Use these credentials:**
   ```
   RTMP URL: rtmp://YOUR_COMPUTER_IP:1935/live
   Stream Key: test
   ```

6. **Watch in browser:**
   - Navigate to `http://YOUR_COMPUTER_IP:8000/admin`

---

## ⚙️ App Configuration Guide

### Stream Quality Settings

#### Resolution Options:
- **480p (640x480)** - Low bandwidth, mobile data friendly
- **720p (1280x720)** - Balanced quality and bandwidth (Recommended)
- **1080p (1920x1080)** - High quality, requires stable connection

#### Frame Rate (FPS):
- **24 FPS** - Cinematic look, lowest bandwidth
- **30 FPS** - Standard streaming (Recommended)
- **60 FPS** - Smooth motion, requires higher bitrate

#### Bitrate Guidelines:
- **Auto** - Let the app choose based on your connection
- **1000 kbps** - 480p @ 24-30 fps
- **2500 kbps** - 720p @ 30 fps
- **5000 kbps** - 1080p @ 30 fps or 720p @ 60 fps
- **8000 kbps** - 1080p @ 60 fps

### Network Requirements

| Quality | Min Download | Min Upload | Recommended Upload |
|---------|-------------|------------|-------------------|
| 480p 30fps | 5 Mbps | 1.5 Mbps | 2 Mbps |
| 720p 30fps | 10 Mbps | 3 Mbps | 5 Mbps |
| 1080p 30fps | 15 Mbps | 5 Mbps | 7 Mbps |
| 1080p 60fps | 20 Mbps | 8 Mbps | 10 Mbps |

---

## 📱 Using the App

### Step-by-Step Guide:

1. **Launch the App**
   - The app will request camera and microphone permissions
   - Grant both permissions to proceed

2. **Configure RTMP Settings**
   - Enter your RTMP Server URL
   - Enter your Stream Key
   - Tap "Test Connection" to verify settings

3. **Adjust Quality Settings**
   - Choose your resolution (480p, 720p, 1080p)
   - Select frame rate (24, 30, or 60 FPS)
   - Set bitrate (Auto recommended)

4. **Camera Controls**
   - Tap the camera flip icon to switch between front/rear cameras
   - Camera can only be switched before starting the stream

5. **Start Streaming**
   - Tap "Start Stream" button
   - Wait for "LIVE" indicator to appear
   - Monitor stream duration and status

6. **Stop Streaming**
   - Tap "Stop Stream" button when finished
   - Stream stats will reset

---

## 🔍 Troubleshooting

### Common Issues:

#### "Failed to start stream"
**Possible causes:**
- Incorrect RTMP URL or Stream Key
- Network connectivity issues
- Server is down or unreachable
- Permissions not granted

**Solutions:**
1. Double-check your RTMP URL and Stream Key
2. Test your internet connection
3. Try "Test Connection" before streaming
4. Ensure camera and microphone permissions are granted

#### "Connection dropped" or buffering
**Possible causes:**
- Unstable internet connection
- Bitrate too high for your connection
- Network congestion

**Solutions:**
1. Lower your resolution (try 720p instead of 1080p)
2. Reduce frame rate (try 30 fps instead of 60)
3. Use "Auto" bitrate setting
4. Switch to WiFi instead of mobile data
5. Move closer to WiFi router

#### Stream appears laggy
**Solutions:**
1. Reduce resolution to 720p or 480p
2. Lower frame rate to 30 or 24 fps
3. Reduce bitrate
4. Close other apps using bandwidth

#### No video preview
**Possible causes:**
- Camera permissions denied
- App doesn't have camera access

**Solutions:**
1. Go to device Settings → Apps → Orange Ai LIVE → Permissions
2. Enable Camera and Microphone permissions
3. Restart the app

#### Audio not working
**Solutions:**
1. Check microphone permissions
2. Ensure device is not muted
3. Test with device's native camera app
4. Restart the app

---

## 📊 Encoder Specifications

### Video Encoding:
- **Codec:** H.264 (Baseline & Main profiles)
- **Color Space:** YUV 4:2:0
- **Key Frame Interval:** 2 seconds
- **Hardware Acceleration:** Enabled when available

### Audio Encoding:
- **Codec:** AAC-LC
- **Sample Rate:** 44.1 kHz / 48 kHz
- **Bitrate:** 128 kbps
- **Channels:** Stereo (2 channels)

---

## 💡 Best Practices

### For Best Streaming Quality:

1. **Use WiFi** instead of mobile data when possible
2. **Test your setup** before going live
3. **Start with 720p @ 30fps** - good balance of quality and reliability
4. **Monitor your connection** - watch for the status indicator
5. **Use landscape mode** for wider viewing experience
6. **Ensure good lighting** for better video quality
7. **Position phone securely** using a tripod or mount
8. **Keep device charged** - streaming drains battery quickly

### For Stable Connections:

1. Position yourself close to WiFi router
2. Close unnecessary apps
3. Use Auto bitrate for adaptive streaming
4. Avoid peak internet usage hours
5. Have a backup mobile data connection ready

---

## 🔐 Privacy & Security

- **No Data Storage:** App does not store RTMP credentials
- **No Authentication:** App doesn't create accounts or store user data
- **Secure Streaming:** Use RTMPS for encrypted connections when available
- **Stream Keys:** Treat your stream keys like passwords - never share them

---

## ⚡ Advanced Features (Coming Soon)

- Screen capture streaming
- System audio capture (Android)
- Stream overlays and graphics
- Multiple camera angles
- Stream recording
- Advanced bitrate adaptation
- Connection quality indicators
- Frame drop monitoring

---

## 🆘 Support

### Getting Help:

- Ensure you're using the latest version of the app
- Check your platform's streaming requirements (YouTube/Facebook/Twitch)
- Verify your internet speed meets minimum requirements
- Test with a local RTMP server first

### Common Platform Limitations:

- **YouTube:** 24-hour wait for first-time streamers
- **Facebook:** Profile/Page must have streaming enabled
- **Twitch:** Account must be in good standing

---

## 📝 Platform Streaming Guidelines

### YouTube:
- Maximum stream duration: 12 hours
- Multiple concurrent streams: Allowed with verified account
- DVR: Available after stream starts

### Facebook:
- Maximum stream duration: 8 hours (continuous), 240 hours (within 90 days)
- Concurrent streams: One live stream at a time
- Save video: Available in settings

### Twitch:
- Maximum stream duration: No limit
- Concurrent streams: One stream per account
- VOD: Available for 14 days (60 days for Partners/Affiliates)

---

## 🎯 Recommended Starting Configuration

For most users, we recommend starting with these settings:

```
Resolution: 720p
FPS: 30
Bitrate: Auto
Camera: Rear (for events/scenery) or Front (for vlogs)
```

This provides excellent quality while being friendly to most internet connections.

---

## 📞 Need More Help?

If you encounter persistent issues:
1. Check device compatibility
2. Update to the latest app version
3. Test your internet speed
4. Review platform-specific requirements
5. Try streaming to a test RTMP server first

Happy Streaming! 🎥✨
