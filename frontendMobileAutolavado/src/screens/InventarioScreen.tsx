import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    SafeAreaView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { colores } from '../constants/colores';

// Definir tipos para los filtros
type FiltroType = 'Todos' | 'Exterior' | 'Interiores';

// Datos de ejemplo para el inventario
const productos = [
    {
        id: 1,
        nombre: 'Shampoo con Cera (5L)',
        categoria: 'Limpieza Exterior',
        stock: 2,
        minimo: 5,
        unidad: 'UNIDADES',
        estado: 'critico',
    },
    {
        id: 2,
        nombre: 'Limpia Vidrios (1L)',
        categoria: 'Interiores',
        stock: 6,
        minimo: 8,
        unidad: 'UNIDADES',
        estado: 'bajo',
    },
    {
        id: 3,
        nombre: 'Microfibras Azules',
        categoria: 'Herramientas',
        stock: 45,
        minimo: 15,
        unidad: 'PAQUETES',
        estado: 'suficiente',
    },
];

export default function InventarioScreen() {
    const [filtroActivo, setFiltroActivo] = useState<FiltroType>('Todos');

    // Función para obtener el color según el estado del stock
    const getColorPorEstado = (estado: string) => {
        switch (estado) {
            case 'critico':
                return colores.error;
            case 'bajo':
                return colores.advertencia;
            case 'suficiente':
                return colores.exito;
            default:
                return colores.texto;
        }
    };

    // Función para obtener el texto del estado
    const getTextoEstado = (estado: string) => {
        switch (estado) {
            case 'critico':
                return 'STOCK CRÍTICO';
            case 'bajo':
                return 'STOCK BAJO';
            case 'suficiente':
                return 'STOCK SUFICIENTE';
            default:
                return '';
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar style="dark" />
            
            {/* Header con título */}
            <View style={styles.header}>
                <Text style={styles.titulo}>Inventario Móvil</Text>
            </View>

            {/* Filtros de categoría */}
            <View style={styles.filtrosWrapper}>
                <ScrollView 
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.filtrosScrollContent}
                >
                    {['Todos', 'Exterior', 'Interiores'].map((filtro) => (
                        <TouchableOpacity
                            key={filtro}
                            style={[
                                styles.filtroBoton,
                                filtroActivo === filtro && styles.filtroBotonActivo
                            ]}
                            onPress={() => setFiltroActivo(filtro as FiltroType)}
                        >
                            <Text style={[
                                styles.filtroTexto,
                                filtroActivo === filtro && styles.filtroTextoActivo
                            ]}>
                                {filtro}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {/* Lista de productos */}
            <ScrollView 
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listaContainer}
            >
                {productos.map((producto) => (
                    <View key={producto.id} style={styles.productoCard}>
                        {/* Estado del stock */}
                        <View style={[
                            styles.estadoBadge,
                            { backgroundColor: getColorPorEstado(producto.estado) }
                        ]}>
                            <Text style={styles.estadoTexto}>
                                {getTextoEstado(producto.estado)}
                            </Text>
                        </View>

                        {/* Nombre del producto */}
                        <Text style={styles.productoNombre}>{producto.nombre}</Text>
                        
                        {/* Categoría */}
                        <Text style={styles.productoCategoria}>
                            Cat: {producto.categoria}
                        </Text>

                        {/* Stock actual */}
                        <Text style={styles.productoStock}>
                            {producto.stock} {producto.unidad}
                        </Text>

                        {/* Stock mínimo */}
                        <Text style={styles.productoMinimo}>
                            Mínimo: {producto.minimo} unidades
                        </Text>

                        {/* Botones de acción */}
                        <View style={styles.botonesContainer}>
                            <TouchableOpacity style={styles.botonEntrada}>
                                <Ionicons name="add-circle-outline" size={20} color={colores.blanco} />
                                <Text style={styles.botonTexto}>Entrada</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.botonSalida}>
                                <Ionicons name="remove-circle-outline" size={20} color={colores.blanco} />
                                <Text style={styles.botonTexto}>Salida</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colores.fondo,
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 15,
        backgroundColor: colores.blanco,
        borderBottomWidth: 1,
        borderBottomColor: colores.grisClaro,
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colores.primario,
    },
    // Filtros horizontales
    filtrosWrapper: {
        backgroundColor: colores.blanco,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: colores.grisClaro,
    },
    filtrosScrollContent: {
        paddingHorizontal: 20,
        gap: 12,
    },
    filtroBoton: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 25,
        backgroundColor: colores.grisClaro,
        minWidth: 100,
        alignItems: 'center',
        justifyContent: 'center',
    },
    filtroBotonActivo: {
        backgroundColor: colores.primario,
    },
    filtroTexto: {
        fontSize: 15,
        color: colores.texto,
        fontWeight: '500',
    },
    filtroTextoActivo: {
        color: colores.blanco,
    },
    listaContainer: {
        padding: 20,
        paddingBottom: 20,
    },
    productoCard: {
        backgroundColor: colores.blanco,
        borderRadius: 15,
        padding: 20,
        marginBottom: 15,
        shadowColor: colores.negro,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    estadoBadge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 15,
        paddingVertical: 6,
        borderRadius: 15,
        marginBottom: 12,
    },
    estadoTexto: {
        color: colores.blanco,
        fontSize: 13,
        fontWeight: 'bold',
    },
    productoNombre: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colores.texto,
        marginBottom: 5,
    },
    productoCategoria: {
        fontSize: 14,
        color: colores.textoSecundario,
        marginBottom: 10,
    },
    productoStock: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colores.texto,
        marginBottom: 2,
    },
    productoMinimo: {
        fontSize: 14,
        color: colores.textoSecundario,
        marginBottom: 15,
    },
    botonesContainer: {
        flexDirection: 'row',
        gap: 10,
    },
    botonEntrada: {
        flex: 1,
        backgroundColor: colores.exito,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 12,
        borderRadius: 10,
        gap: 5,
    },
    botonSalida: {
        flex: 1,
        backgroundColor: colores.error,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 12,
        borderRadius: 10,
        gap: 5,
    },
    botonTexto: {
        color: colores.blanco,
        fontSize: 14,
        fontWeight: '600',
    },
});