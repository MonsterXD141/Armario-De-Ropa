import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export const MiniPlayer = () => {
  const [suggestion, setSuggestion] = useState(null);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products/1')
      .then(res => res.json())
      .then(json => setSuggestion(json))
      .catch(e => console.log(e));
  }, []);

  if (!suggestion) return null;

  return (
    <View style={styles.container}>
      <Image source={{ uri: suggestion.image }} style={styles.img} />
      <View>
        <Text style={styles.label}>Sugerencia de Temporada</Text>
        <Text style={styles.title}>{suggestion.title.substring(0, 30)}...</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { position: 'absolute', bottom: 0, width: '100%', height: 70, backgroundColor: '#1a1a1a', flexDirection: 'row', alignItems: 'center', padding: 10 },
  img: { width: 50, height: 50, borderRadius: 5, marginRight: 15 },
  label: { color: '#888', fontSize: 10 },
  title: { color: '#fff', fontWeight: 'bold' }
});