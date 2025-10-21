import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';
import { useCameraDevice, useCameraPermission, Camera, useFrameProcessor } from 'react-native-vision-camera';

export default function App() {
  const device = useCameraDevice('back')
  const { hasPermission, requestPermission } = useCameraPermission()

  const handlePermission = async () => {
    const perm = await requestPermission()
    if (perm) {
      console.log("📌 Permission granted")
    } else {
      console.log("📌 Permission denied")
    }
  }

  if (!hasPermission) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>No permission</Text>
        <Button title="Grant camera access" onPress={handlePermission} />
      </View>
    );
  }

  if (device == null) return <View><Text>No device</Text></View>;

  const frameProcessor = useFrameProcessor((frame) => {
    'worklet'
    console.log(`Frame: ${frame.width}x${frame.height} (${frame.pixelFormat})`)
  }, [])

  return (
    <View style={{ flex: 1 }}>
      <Camera style={StyleSheet.absoluteFill} device={device} isActive={true} frameProcessor={frameProcessor} />
      <StatusBar style="auto" />
    </View>
  );
}