import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router'; // Añadimos Stack
import { useContext } from 'react';
import { WardrobeContext } from '../../src/context/WardrobeContext';

export default function ItemDetail() {
  const { id } = useLocalSearchParams();
  const { items } = useContext(WardrobeContext);
  const router = useRouter();

  const item = items.find((i: any) => i.id === id);

  if (!item) return <View style={styles.container}><Text style={{color: 'white'}}>No encontrado</Text></View>;

  return (
    <View style={styles.container}>
      {/* CORRECCIÓN: Esto oculta la barra blanca de arriba con el texto item/[id] */}
      <Stack.Screen options={{ headerShown: false }} />

      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>← Volver</Text>
      </TouchableOpacity>
      
      <Image 
        source={{ uri: item.uri }} 
        style={styles.fullImage} 
        resizeMode="contain" 
      />
      
      <View style={styles.footer}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.category}>{item.category}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  backButton: { 
    position: 'absolute', 
    top: 50, 
    left: 20, 
    zIndex: 10, 
    padding: 10,
    backgroundColor: 'rgba(0,0,0,0.5)', // Un fondo sutil para que se vea mejor sobre la foto
    borderRadius: 20
  },
  backText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  fullImage: { width: '100%', height: '80%' },
  footer: { 
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 30, 
    backgroundColor: 'rgba(26, 26, 26, 0.9)', 
    borderTopLeftRadius: 30, 
    borderTopRightRadius: 30 
  },
  title: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  category: { color: '#aaa', fontSize: 20, marginTop: 5 }
});