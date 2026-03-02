import React, { useRef, useState } from 'react';
import {
  View,
  FlatList,
  useWindowDimensions,
  StyleSheet,
  TouchableOpacity,
  Text,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Image,
  StatusBar,
  ScrollView,
  Animated,
  PanResponder,
  Alert,
} from 'react-native';
import { type VideoRef } from 'react-native-video';
import RNFS from 'react-native-fs';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import ReelPlayer from '../components/ReelPlayer';

import { PermissionsAndroid } from 'react-native';

const ICONS = {
  heart: 'https://img.icons8.com/ios/100/ffffff/like--v1.png',
  comment: 'https://img.icons8.com/ios/100/ffffff/speech-bubble--v1.png',
  share: 'https://img.icons8.com/ios/100/ffffff/sent.png',
  list: 'https://img.icons8.com/ios/100/ffffff/menu-2.png',
  emoji: 'https://img.icons8.com/ios/100/888888/happy--v1.png',
  send: 'https://img.icons8.com/ios-filled/100/00AEEF/sent.png',
  mute: 'https://img.icons8.com/ios-filled/100/ffffff/mute.png',
  unmute: 'https://img.icons8.com/ios-filled/100/ffffff/high-volume.png',
  play: 'https://img.icons8.com/ios-filled/100/ffffff/play.png',
  check: 'https://img.icons8.com/ios-filled/100/00FF00/checked.png',
};

type ReelBaseItem = { id: string; video: string; type: 'reel' | 'video' };
type ReelDataItem = ReelBaseItem & {
  user: string;
  title: string;
  description: string;
  likes: number;
  commentsCount: number;
  role: string;
  avatar: string;
};

const baseItems: ReelBaseItem[] = [
  { id: '1', video: 'https://vjs.zencdn.net/v/oceans.mp4', type: 'video' },
  {
    id: '2',
    video: 'https://www.w3schools.com/html/mov_bbb.mp4',
    type: 'video',
  },
  {
    id: '3',
    video: 'https://samplelib.com/lib/preview/mp4/sample-20s.mp4',
    type: 'video',
  },
  {
    id: '4',
    video: 'https://samplelib.com/lib/preview/mp4/sample-30s.mp4',
    type: 'reel',
  },
  {
    id: '5',
    video: 'https://media.w3.org/2010/05/sintel/trailer_hd.mp4',
    type: 'video',
  },
];

const reelsData: ReelDataItem[] = baseItems.map((item, i) => ({
  ...item,
  user: 'John Doe',
  title: 'Nonstop Sports Energy',
  description: 'Catch the best sports highlights packed with energy.',
  likes: 200 + i,
  commentsCount: 20 + i,
  role: 'Physio Expert',
  avatar: `https://i.pravatar.cc/150?u=${i}`,
}));

const ReelsScreen = () => {
  const { height, width } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const [activeIndex, setActiveIndex] = useState(0);
  // const [paused, setPaused] = useState(false);
  const [pausedList, setPausedList] = useState(reelsData.map(() => false));
  const [muted, setMuted] = useState(false);
  const [commentVisible, setCommentVisible] = useState(false);

  const [downloadProgress, setDownloadProgress] = useState<number[]>(
    reelsData.map(() => 0),
  );
  const [downloadingIndex, setDownloadingIndex] = useState<number | null>(null);
  const [downloadDone, setDownloadDone] = useState<boolean[]>(
    reelsData.map(() => false),
  );

  const videoRefs = useRef<Array<React.RefObject<VideoRef | null>>>(
    reelsData.map(() => React.createRef<VideoRef>()),
  ).current;
  const videoProgress = useRef(
    reelsData.map(() => new Animated.Value(0)),
  ).current;
  const videoDuration = useRef(reelsData.map(() => 0)).current;

  const handleProgress = (index: number, currentTime: number) => {
    if (videoDuration[index] > 0) {
      videoProgress[index].setValue(currentTime / videoDuration[index]);
    }
  };

  const handleLoad = (index: number, data: { duration: number }) => {
    videoDuration[index] = data.duration;
  };

  const handleSeek = (index: number, seconds: number) => {
    const current = (videoProgress[index] as any)._value * videoDuration[index];

    let newTime = current + seconds;

    if (newTime < 0) newTime = 0;
    if (newTime > videoDuration[index]) newTime = videoDuration[index];

    videoRefs[index].current?.seek(newTime);
  };

  // REAL DOWNLOAD FUNCTION
  const downloadVideo = async (index: number, url: string) => {
    const hasPermission = await requestStoragePermission();
    if (!hasPermission) {
      Alert.alert(
        'Permission denied',
        'Cannot save video without storage permission',
      );
      return;
    }
    try {
      setDownloadingIndex(index);
      const fileName = `video_${Date.now()}_${index}.mp4`;
      const destPath = `${RNFS.DocumentDirectoryPath}/${fileName}`;

      const download = RNFS.downloadFile({
        fromUrl: url,
        toFile: destPath,
        progressDivider: 1,
        progress: res => {
          const percent = res.contentLength
            ? res.bytesWritten / res.contentLength
            : 0;
          setDownloadProgress(prev => {
            const copy = [...prev];
            copy[index] = percent;
            return copy;
          });
        },
      });

      await download.promise;

      setDownloadingIndex(null);
      setDownloadDone(prev => {
        const copy = [...prev];
        copy[index] = true;
        return copy;
      });

      Alert.alert('Download Complete', `Video saved at:\n${destPath}`);
    } catch (err) {
      setDownloadingIndex(null);
      Alert.alert('Download Failed', 'Please try again.');
      console.log(err);
    }
  };

  const requestStoragePermission = async () => {
    if (Platform.OS !== 'android') return true;
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        {
          title: 'Storage Permission',
          message: 'App needs access to your storage to save videos',
          buttonPositive: 'OK',
        },
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn(err);
      return false;
    }
  };

  const onViewRef = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      const idx = viewableItems[0].index;
      setActiveIndex(idx);
      console.log('[ReelsScreen] activeIndex ->', idx);

      reelsData.forEach((_, i) => {
        if (i !== idx) {
          videoRefs[i].current?.seek(0);
          videoProgress[i].setValue(0);
        }
      });
    }
  });

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        setPausedList(prev => {
          const copy = [...prev];
          copy[activeIndex] = true;
          return copy;
        });
      },
      onPanResponderMove: (e, gestureState) => {
        const newProgress = Math.min(
          Math.max(gestureState.moveX / width, 0),
          1,
        );
        videoProgress[activeIndex].setValue(newProgress);
      },
      onPanResponderRelease: () => {
        const seekTime =
          (videoProgress[activeIndex] as any)._value *
          videoDuration[activeIndex];
        videoRefs[activeIndex].current?.seek(seekTime);
        setPausedList(prev => {
          const copy = [...prev];
          copy[activeIndex] = false;
          return copy;
        });
      },
    }),
  ).current;

  const renderItem = ({
    item,
    index,
  }: {
    item: ReelDataItem;
    index: number;
  }) => {
    const isActive = activeIndex === index;

    return (
      <View style={{ height, width }}>
        <ReelPlayer
          ref={videoRefs[index]}
          uri={item.video}
          type={item.type}
          muted={muted}
          paused={!isActive || pausedList[index] || commentVisible}
          onTogglePause={() => {
            setPausedList(prev => {
              const copy = [...prev];
              copy[index] = !copy[index];
              return copy;
            });
          }}
          onSeek={sec => handleSeek(index, sec)}
          onLoad={duration => handleLoad(index, { duration })}
          onProgress={current =>
            isActive ? handleProgress(index, current) : undefined
          }
        />

        {/* DOWNLOAD OVERLAY */}
        {downloadingIndex === index && (
          <View style={styles.downloadOverlay}>
            <Text style={styles.downloadText}>
              Downloading {Math.floor(downloadProgress[index] * 100)}%
            </Text>
            <View style={styles.downloadBarBackground}>
              <View
                style={[
                  styles.downloadBar,
                  { width: `${downloadProgress[index] * 100}%` },
                ]}
              />
            </View>
          </View>
        )}

        {/* PLAY ICON */}
        {pausedList[index] && isActive && (
          <View style={styles.playOverlay} pointerEvents="none">
            <Image source={{ uri: ICONS.play }} style={styles.playIcon} />
          </View>
        )}

        {/* MUTE BUTTON */}
        <TouchableOpacity
          style={[styles.muteBtn, { top: insets.top + 10 }]}
          onPress={() => setMuted(!muted)}
        >
          <Image
            source={{ uri: muted ? ICONS.mute : ICONS.unmute }}
            style={styles.muteIcon}
          />
        </TouchableOpacity>

        {/* PROGRESS BAR */}
        <View
          style={[styles.bottomProgressContainer, { width }]}
          {...panResponder.panHandlers}
        >
          <Animated.View
            style={[
              styles.bottomProgress,
              {
                width: videoProgress[index].interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0%', '100%'],
                }),
              },
            ]}
          />
        </View>

        {/* BOTTOM UI */}
        <View
          style={[
            styles.bottomOverlay,
            { width, paddingBottom: insets.bottom + 20 },
          ]}
        >
          <View style={styles.userSection}>
            <Image source={{ uri: item.avatar }} style={styles.userAvatar} />
            <View>
              <Text style={styles.userName}>{item.user}</Text>
              <Text style={styles.userRole}>{item.role}</Text>
            </View>
          </View>

          <Text style={styles.videoTitle}>{item.title}</Text>
          <Text style={styles.videoDesc} numberOfLines={2}>
            {item.description}
          </Text>

          <View style={styles.actionsRow}>
            <View style={styles.leftActions}>
              <TouchableOpacity style={styles.actionBtn}>
                <Image
                  source={{ uri: ICONS.heart }}
                  style={styles.actionIcon}
                />
                <Text style={styles.actionCount}>{item.likes}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() => setCommentVisible(true)}
              >
                <Image
                  source={{ uri: ICONS.comment }}
                  style={styles.actionIcon}
                />
                <Text style={styles.actionCount}>{item.commentsCount}</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionBtn}>
                <Image
                  source={{ uri: ICONS.share }}
                  style={styles.actionIcon}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.rightActions}>
              <TouchableOpacity
                onPress={() => downloadVideo(index, item.video)}
              >
                <Image source={{ uri: ICONS.list }} style={styles.actionIcon} />
              </TouchableOpacity>

              {downloadDone[index] && (
                <Image
                  source={{ uri: ICONS.check }}
                  style={[styles.actionIcon, { marginLeft: 15 }]}
                />
              )}
            </View>
          </View>
        </View>
      </View>
    );
  };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'black' }}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      <FlatList<ReelDataItem>
        data={reelsData}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        pagingEnabled
        snapToInterval={height}
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        onViewableItemsChanged={onViewRef.current}
        viewabilityConfig={{ itemVisiblePercentThreshold: 80 }}
        getItemLayout={(data, index) => ({
          length: height,
          offset: height * index,
          index,
        })}
      />

      {/* Comment Modal */}
      <Modal
        visible={commentVisible}
        transparent
        animationType="fade"
        statusBarTranslucent
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            activeOpacity={1}
            onPress={() => setCommentVisible(false)}
          />
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            style={styles.keyboardView}
          >
            <View
              style={[
                styles.commentSheet,
                { paddingBottom: insets.bottom + 20 },
              ]}
            >
              <View style={styles.indicator} />
              <Text style={styles.commentHeaderTitle}>Comments</Text>
              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 20 }}
              >
                <CommentItem
                  name="Jakob Vaccaro"
                  msg="Great content! 🔥"
                  time="2h ago"
                />
              </ScrollView>
              <View style={styles.inputArea}>
                <Image source={{ uri: ICONS.emoji }} style={styles.inputIcon} />
                <TextInput
                  placeholder="Write a comment..."
                  placeholderTextColor="#666"
                  style={styles.textInput}
                />
                <TouchableOpacity>
                  <Image
                    source={{ uri: ICONS.send }}
                    style={styles.inputIcon}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const CommentItem = ({
  name,
  msg,
  time,
}: {
  name: string;
  msg: string;
  time: string;
}) => (
  <View style={styles.cItem}>
    <Image
      source={{ uri: `https://i.pravatar.cc/100?u=${name}` }}
      style={styles.cAvatar}
    />
    <View style={{ flex: 1 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={styles.cName}>{name}</Text>
        <Text style={styles.cTime}>{time}</Text>
      </View>
      <Text style={styles.cMsg}>{msg}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  video: { position: 'absolute', width: '100%', height: '100%' },
  muteBtn: { position: 'absolute', right: 25, zIndex: 10 },
  muteIcon: { width: 26, height: 26 },
  playOverlay: {
    position: 'absolute',
    alignSelf: 'center',
    top: '45%',
    zIndex: 10,
    padding: 5,
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 60,
    alignItems: 'center',
  },
  playIcon: { width: 50, height: 50 },
  bottomOverlay: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    paddingHorizontal: 20,
  },
  bottomProgressContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  bottomProgress: { height: '100%', backgroundColor: 'red' },
  userSection: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  userAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: '#fff',
    marginRight: 10,
  },
  userName: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  userRole: { color: '#bbb', fontSize: 12 },
  videoTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  videoDesc: { color: '#ddd', marginBottom: 15 },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftActions: { flexDirection: 'row', alignItems: 'center' },
  rightActions: { flexDirection: 'row', alignItems: 'center' },
  actionBtn: { flexDirection: 'row', alignItems: 'center', marginRight: 20 },
  actionIcon: { width: 24, height: 24 },
  actionCount: { color: '#fff', marginLeft: 6 },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.7)',
    bottom: '-20%',
  },
  keyboardView: { width: '100%' },
  commentSheet: {
    backgroundColor: '#0B0E14',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingHorizontal: 20,
    paddingTop: 15,
    height: '70%',
    zIndex: 1000,
    elevation: 20,
  },
  inputArea: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161A22',
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 50,
    marginTop: 10,
  },
  indicator: {
    width: 35,
    height: 4,
    backgroundColor: '#222',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 10,
  },
  commentHeaderTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  cItem: { flexDirection: 'row', marginBottom: 20 },
  cAvatar: { width: 36, height: 36, borderRadius: 18, marginRight: 12 },
  cName: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
  cTime: { color: '#555', fontSize: 11 },
  cMsg: { color: '#999', fontSize: 13 },
  textInput: { flex: 1, color: '#fff', marginHorizontal: 10 },
  inputIcon: { width: 22, height: 22 },

  downloadOverlay: {
    position: 'absolute',
    top: '40%',
    alignSelf: 'center',
    zIndex: 15,
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  downloadText: { color: '#fff', marginBottom: 10 },
  downloadBarBackground: {
    width: 200,
    height: 6,
    backgroundColor: '#555',
    borderRadius: 3,
  },
  downloadBar: { height: '100%', backgroundColor: 'lime', borderRadius: 3 },
});

export default ReelsScreen;
