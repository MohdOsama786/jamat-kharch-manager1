import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';
import appHtml from './assets/appHtml';

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <View style={styles.container}>
        <WebView
          originWhitelist={['*']}
          source={{ html: appHtml }}
          javaScriptEnabled
          domStorageEnabled
          allowFileAccess
          mixedContentMode="never"
          style={styles.webview}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#ffffff' },
  container: { flex: 1 },
  webview: { flex: 1, backgroundColor: '#ffffff' },
});
