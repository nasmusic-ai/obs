import React from 'react';
import { ApiVideoLiveStreamView } from '@api.video/react-native-livestream';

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

// This file is used for iOS and Android
// For web, LiveStreamView.web.tsx is used automatically by Metro
export const LiveStreamView = React.forwardRef((props: LiveStreamViewProps, ref: any) => {
  return <ApiVideoLiveStreamView ref={ref} {...props} />;
});
