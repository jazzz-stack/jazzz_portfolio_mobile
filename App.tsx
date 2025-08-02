/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { SafeAreaView, StatusBar, StyleSheet, useColorScheme, View, Alert, Linking } from 'react-native';
import { WebView } from 'react-native-webview';
import RNFS from 'react-native-fs';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  const handleMessage = async (event: any) => {
    try {
      const message = JSON.parse(event.nativeEvent.data);
      if (message.type === 'PDF_GENERATED') {
        const { data, filename } = message;
        
        // Extract base64 data from data URI
        const base64Data = data.split(',')[1];
        
        // Define file path (Downloads folder)
        const downloadPath = `${RNFS.DownloadDirectoryPath}/${filename}`;
        
        // Write PDF file to device
        await RNFS.writeFile(downloadPath, base64Data, 'base64');
        
        Alert.alert(
          'PDF Downloaded',
          `CV has been saved to Downloads folder as ${filename}`,
          [
            { text: 'Cancel', style: 'cancel' },
            { 
              text: 'Open Downloads', 
              onPress: () => {
                // Open Downloads folder
                Linking.openURL(`file://${RNFS.DownloadDirectoryPath}`).catch(() => {
                  // Fallback: try to open file manager or downloads app
                  Linking.openURL('content://com.android.externalstorage.documents/document/primary%3ADownload').catch(() => {
                    Alert.alert('Info', 'Please check your Downloads folder manually.');
                  });
                });
              }
            }
          ]
        );
        
        console.log('PDF saved to:', downloadPath);
      }
    } catch (error) {
      console.error('Error handling PDF download:', error);
      Alert.alert('Error', 'Failed to download PDF. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
            <View style={{ flex: 1 ,marginTop: 20 }}>
        <WebView
          source={{ uri: 'https://jazzz-stack.github.io/jazzz_portfolio/#/cv' }}
          onMessage={handleMessage}
          onError={(_syntheticEvent) => {
            // const { nativeEvent } = syntheticEvent;
            // console.error('WebView error: ', nativeEvent);
          }}
          onHttpError={(_syntheticEvent) => {
            // const { nativeEvent } = syntheticEvent;
            // console.error('WebView HTTP error: ', nativeEvent);
          }}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          startInLoadingState={true}
          scalesPageToFit={true}
          allowsInlineMediaPlayback={true}
          mixedContentMode="compatibility"
          originWhitelist={['*']}
          style={{ flex: 1 }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
