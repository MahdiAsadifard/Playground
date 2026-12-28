import { StatusBar, StyleSheet, Text, View } from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

import PurgingContainer from './features/purging/PurgingContainer'; 
import { colors } from "./common/global";
import { BannerProvider } from "./common/hooks/bannerHook";

export default function App() {

  return (
    <BannerProvider>
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <StatusBar barStyle="light-content" />
          <PurgingContainer />
        </SafeAreaView>
      </SafeAreaProvider>
    </BannerProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.main
  },
});
