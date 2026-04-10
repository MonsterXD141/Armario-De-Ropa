import React, { useContext } from 'react';
import { View, FlatList, Text, StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { WardrobeContext } from '../src/context/WardrobeContext';
import { MiniPlayer } from '../src/components/MiniPlayer';

const { width } = Dimensions.get('window');
const columnWidth = (width / 2) - 20;

const HomeScreen = () => {
  const context = useContext(WardrobeContext);
  const items = context?.items || [];
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>StyleStack</Text>
      
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          /* CORRECCIÓN: Ahora al tocar la tarjeta, navega al detalle de la prenda */
          <TouchableOpacity 
            style={styles.card}
            onPress={() => router.push(`/item/${item.id}`)}
            activeOpacity={0.8}
          >
            <Image 
              source={{ uri: item.uri }} 
              style={styles.image} 
              resizeMode="cover"
            />
            <View style={styles.info}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemCategory}>{item.category}</Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Armario vacío. ¡Toma tu primera foto!</Text>
        }
      />

      <TouchableOpacity 
        style={styles.fab} 
        onPress={() => router.push('/camera')}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      <MiniPlayer />
    </View>
  );
};

export default function App() {
  return <HomeScreen />;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  header: { fontSize: 32, fontWeight: 'bold', padding: 20, paddingTop: 60, color: '#1a1a1a' },
  listContainer: { paddingHorizontal: 10, paddingBottom: 120 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    margin: 8,
    width: columnWidth,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: {
    width: '100%',
    height: 180,
  },
  info: { padding: 10 },
  itemName: { fontSize: 14, fontWeight: 'bold', color: '#333' },
  itemCategory: { fontSize: 12, color: '#888', marginTop: 2 },
  empty: { textAlign: 'center', marginTop: 100, color: '#999', fontSize: 16 },
  fab: {
    position: 'absolute',
    right: 25,
    bottom: 100,
    backgroundColor: '#000',
    width: 65,
    height: 65,
    borderRadius: 33,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
  },
  fabText: { color: 'white', fontSize: 35, fontWeight: '300' }
});