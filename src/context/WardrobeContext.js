import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const WardrobeContext = createContext();

export const WardrobeProvider = ({ children }) => {
  const [items, setItems] = useState([]);

  // Cargar datos al iniciar
  useEffect(() => {
    const loadItems = async () => {
      try {
        const saved = await AsyncStorage.getItem('@wardrobe_data');
        if (saved) setItems(JSON.parse(saved));
      } catch (e) {
        console.error("Error cargando el armario:", e);
      }
    };
    loadItems();
  }, []);

  // Agregar prenda (Versión optimizada)
  const addItem = async (newItem) => {
    try {
      // Usamos el estado previo (prev) para garantizar que no se pierdan datos
      setItems((prevItems) => {
        const updated = [...prevItems, newItem];
        
        // Guardamos en AsyncStorage justo después de calcular el nuevo arreglo
        AsyncStorage.setItem('@wardrobe_data', JSON.stringify(updated));
        
        return updated;
      });
    } catch (e) {
      console.error("Error guardando la prenda:", e);
    }
  };

  return (
    <WardrobeContext.Provider value={{ items, addItem }}>
      {children}
    </WardrobeContext.Provider>
  );
};