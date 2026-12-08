import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';
import ReactNativeModal from '@itaikta/react-native-modal';

export default function App() {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Button title="Open Modal" onPress={() => setVisible(true)} />
      <ReactNativeModal
        isVisible={visible}
        onBackdropPress={() => setVisible(false)}
      >
        <View style={styles.modalContent}>
          <Text style={styles.modalText}>Hello from Expo!</Text>
          <Button title="Close Modal" onPress={() => setVisible(false)} />
        </View>
      </ReactNativeModal>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalContent: {
    padding: 24,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  modalText: {
    marginBottom: 16,
    textAlign: 'center',
  },
});
