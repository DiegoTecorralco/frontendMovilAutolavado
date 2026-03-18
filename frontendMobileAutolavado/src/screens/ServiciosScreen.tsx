import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colores } from '../constants/colores';

const servicios = [
  { id: 1, nombre: 'Lavado Básico', precio: 150, descripcion: 'Lavado exterior e interior básico' },
  { id: 2, nombre: 'Lavado Completo', precio: 250, descripcion: 'Lavado exhaustivo de todo el vehículo' },
  { id: 3, nombre: 'Encerado', precio: 400, descripcion: 'Protección y brillo con cera de alta calidad' },
  { id: 4, nombre: 'Limpieza de Tapicería', precio: 300, descripcion: 'Limpieza profunda de asientos' },
];

export default function ServiciosScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={servicios}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <View style={styles.cardHeader}>
              <Ionicons name="car" size={40} color={colores.primario} />
              <View style={styles.cardInfo}>
                <Text style={styles.nombre}>{item.nombre}</Text>
                <Text style={styles.precio}>${item.precio}</Text>
              </View>
            </View>
            <Text style={styles.descripcion}>{item.descripcion}</Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.lista}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colores.fondo },
  lista: { padding: 15 },
  card: {
    backgroundColor: colores.blanco,
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardInfo: {
    marginLeft: 15,
    flex: 1,
  },
  nombre: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colores.texto,
  },
  precio: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colores.primario,
    marginTop: 5,
  },
  descripcion: {
    fontSize: 14,
    color: colores.gris,
    marginTop: 5,
  },
});