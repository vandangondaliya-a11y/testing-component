import React, { forwardRef, useRef, useState, useEffect } from 'react';
import {
  Pressable,
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import Video, { type VideoRef } from 'react-native-video';

type ReelKind = 'reel' | 'video';

type Props = {
  uri: string;
  type: ReelKind;
  paused: boolean;
  muted: boolean;
  onTogglePause: () => void;
  onSeek: (seconds: number) => void;
  onLoad?: (duration: number) => void;
  onProgress?: (currentTime: number) => void;
};

const ICONS = {
  play: 'https://img.icons8.com/ios-filled/100/ffffff/play.png',
  pause: 'https://img.icons8.com/ios-filled/100/ffffff/pause.png',
  forward: 'https://img.icons8.com/ios-filled/100/ffffff/fast-forward.png',
  backward: 'https://img.icons8.com/ios-filled/100/ffffff/rewind.png',
  resize: 'https://img.icons8.com/ios-filled/100/ffffff/resize.png',
};

const ReelPlayer = forwardRef<VideoRef, Props>(
  (
    { uri, type, paused, muted, onTogglePause, onSeek, onLoad, onProgress },
    ref,
  ) => {
    const [showControls, setShowControls] = useState(false);
    const [resizeMode, setResizeMode] = useState<'cover' | 'contain'>(
      type === 'reel' ? 'cover' : 'contain',
    );

    const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const showControlsTemporarily = () => {
      setShowControls(true);
      if (hideTimer.current) clearTimeout(hideTimer.current);
      hideTimer.current = setTimeout(() => {
        setShowControls(false);
      }, 3000);
    };

    useEffect(() => {
      return () => {
        if (hideTimer.current) clearTimeout(hideTimer.current);
      };
    }, []);

    const handleMainPress = () => {
      if (showControls) {
        setShowControls(false);
        if (hideTimer.current) clearTimeout(hideTimer.current);
      } else {
        showControlsTemporarily();
      }
    };

    return (
      <Pressable style={styles.container} onPress={handleMainPress}>
        <Video
          ref={ref}
          source={{ uri }}
          style={StyleSheet.absoluteFill}
          resizeMode={resizeMode}
          repeat
          muted={muted}
          paused={paused}
          onLoad={data => onLoad?.(data.duration)}
          onProgress={data => onProgress?.(data.currentTime)}
        />

        {/* CONTROLS OVERLAY */}
        {showControls && (
          <View style={styles.overlay}>
            <View style={styles.controlsRow}>
              {/* BACKWARD */}
              <TouchableOpacity
                onPress={() => {
                  onSeek(-10);
                  showControlsTemporarily();
                }}
                style={styles.iconBtn}
              >
                <Image source={{ uri: ICONS.backward }} style={styles.icon} />
              </TouchableOpacity>

              {/* PLAY / PAUSE */}
              <TouchableOpacity
                onPress={() => {
                  onTogglePause();
                  showControlsTemporarily();
                }}
                style={styles.centerBtn}
              >
                <Image
                  source={{ uri: paused ? ICONS.play : ICONS.pause }}
                  style={styles.bigIcon}
                />
              </TouchableOpacity>

              {/* FORWARD */}
              <TouchableOpacity
                onPress={() => {
                  onSeek(10);
                  showControlsTemporarily();
                }}
                style={styles.iconBtn}
              >
                <Image source={{ uri: ICONS.forward }} style={styles.icon} />
              </TouchableOpacity>
            </View>

            {/* RESIZE TOGGLE */}
            <TouchableOpacity
              onPress={() => {
                setResizeMode(prev => (prev === 'cover' ? 'contain' : 'cover'));
                showControlsTemporarily();
              }}
              style={styles.resizeBtn}
            >
              <Image source={{ uri: ICONS.resize }} style={styles.icon} />
            </TouchableOpacity>
          </View>
        )}
      </Pressable>
    );
  },
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },

  iconBtn: {
    padding: 20,
    marginHorizontal: 15,
  },

  centerBtn: {
    padding: 10,
    marginHorizontal: 15,
  },

  icon: {
    width: 32,
    height: 32,
    tintColor: '#fff',
  },

  bigIcon: {
    width: 64,
    height: 64,
    tintColor: '#fff',
  },

  resizeBtn: {
    position: 'absolute',
    bottom: 60,
    right: 20,
    padding: 10,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 8,
  },
});

export default ReelPlayer;
