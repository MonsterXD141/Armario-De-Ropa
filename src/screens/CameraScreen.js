import React, { useState, useRef, useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Camera, useCameraPermissions } from 'expo-camera';
import { WardrobeContext } from '../context/WardrobeContext';

export default function CameraScreen({ navigation }) {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef(null);
  const { addItem } = useContext(WardrobeContext);

  if (!permission) return <View />; // Cargando permisos

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: 'center' }}>Necesitamos permiso para usar la cámara</Text>
        <TouchableOpacity onPress={requestPermission} style={styles.button}>
          <Text style={styles.text}>Dar Permiso</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePicture = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync();
      // Guardamos la prenda con un nombre genérico por ahora
      addItem({
        id: Date.now().toString(),
        uri: photo.uri,
        name: 'Nueva Prenda',
        category: 'Camisetas' // Categoría por defecto [cite: 5]
      });
      alert('¡Prenda guardada en el armario!');
      navigation.goBack(); // Regresar al inventario
    }
  };

  return (
    <View style={styles.container}>
      <Camera style={styles.camera} ref={cameraRef}>
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
            <Text style={styles.text}>Capturar</Text>
          </TouchableOpacity>
        </View>
      </Camera>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center' },
  camera: { flex: 1 },
  buttonContainer: { flex: 1, backgroundColor: 'transparent', flexDirection: 'row', justifyContent: 'center', margin: 40 },
  captureButton: { alignSelf: 'flex-end', alignItems: 'center', backgroundColor: '#fff', padding: 20, borderRadius: 50 },
  text: { fontSize: 18, color: 'black' },
});