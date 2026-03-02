import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import ReelsScreen from './src/screens/ReelsScreen';
import { LiveStreamContent } from './src/screens/LiveStreamContent';
import TipsScreen from './src/screens/TipsScreen';

const App = () => {
  return (
    <SafeAreaProvider>
      <ReelsScreen />
      {/* <LiveStreamContent /> */}
      {/* <NotificationsScreen /> */}
      {/* <SearchScreen /> */}
      {/* <TipsScreen /> */}
    </SafeAreaProvider>
  );
};

export default App;
