import React, { useState, useRef, useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera'; 
import { useRouter } from 'expo-router';
import { WardrobeContext } from '../src/context/WardrobeContext';

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null); 
  const router = useRouter();

  // CORRECCIÓN: Evitamos que la app explote si el contexto es undefined
  const context = useContext(WardrobeContext);
  const items = context?.items || [];
  const addItem = context?.addItem;

  if (!permission) return <View />;
  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <TouchableOpacity onPress={requestPermission} style={styles.button}>
          <Text style={{color: 'white'}}>Dar Permiso</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePicture = async () => {
    // Verificamos que addItem exista antes de llamarlo
    if (cameraRef.current && addItem) {
      try {
        const photo = await cameraRef.current.takePictureAsync(); 
        if (photo) {
          addItem({
            id: Date.now().toString(),
            uri: photo.uri,
            name: `Prenda ${items.length + 1}`,
            category: 'Camisetas' 
          });
          router.back();
        }
      } catch (error) {
        console.error("Error al capturar:", error);
      }
    }
  };

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} ref={cameraRef} />

      <View style={styles.overlay}>
        <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
          <View style={styles.innerCircle} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' },
  camera: { flex: 1 },
  overlay: {
    position: 'absolute', 
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'white',
  },
  button: { padding: 20, backgroundColor: '#007AFF', alignSelf: 'center', marginTop: 100 }
});