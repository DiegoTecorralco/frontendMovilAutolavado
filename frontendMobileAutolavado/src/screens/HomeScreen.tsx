import React from 'react';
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
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/types';
import { colores } from '../constants/colores';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

export default function HomeScreen() {
    const navigation = useNavigation<HomeScreenNavigationProp>();

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar style="dark" />
            <ScrollView 
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContainer}
            >
                {/* Saludo y nombre */}
                <View style={styles.header}>
                    <Text style={styles.saludo}>Hola,</Text>
                    <Text style={styles.nombre}>Teco</Text>
                    <Text style={styles.bienvenido}>Bienvenido de nuevo</Text>
                </View>

                {/* Botón Agregar lavado */}
                <TouchableOpacity 
                    style={styles.botonAgregar}
                    onPress={() => navigation.navigate('AgregarLavado')}
                >
                    <Ionicons name="add-circle-outline" size={24} color={colores.blanco} />
                    <Text style={styles.textoBotonAgregar}>Agregar lavado</Text>
                </TouchableOpacity>

                {/* Acceso rápido */}
                <View style={styles.accesoRapidoContainer}>
                    <Text style={styles.accesoRapidoTitulo}>Acceso rápido</Text>
                    
                    {/* Primera fila de opciones */}
                    <View style={styles.opcionesGrid}>
                        <TouchableOpacity 
                            style={styles.opcionItem}
                            onPress={() => navigation.navigate('MisVehiculos')}
                        >
                            <View style={styles.iconoContainer}>
                                <Ionicons name="car" size={32} color={colores.primario} />
                            </View>
                            <Text style={styles.opcionTexto}>Mis Vehículos</Text>
                        </TouchableOpacity>

                        <TouchableOpacity 
                            style={styles.opcionItem}
                            onPress={() => navigation.navigate('Promociones')}
                        >
                            <View style={styles.iconoContainer}>
                                <Ionicons name="pricetag" size={32} color={colores.primario} />
                            </View>
                            <Text style={styles.opcionTexto}>Promociones</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Segunda fila de opciones (repetida como en la imagen) */}
                    <View style={styles.opcionesGrid}>
                        <TouchableOpacity 
                            style={styles.opcionItem}
                            onPress={() => navigation.navigate('MisVehiculos')}
                        >
                            <View style={styles.iconoContainer}>
                                <Ionicons name="car" size={32} color={colores.primario} />
                            </View>
                            <Text style={styles.opcionTexto}>Mis Vehículos</Text>
                        </TouchableOpacity>

                        <TouchableOpacity 
                            style={styles.opcionItem}
                            onPress={() => navigation.navigate('Promociones')}
                        >
                            <View style={styles.iconoContainer}>
                                <Ionicons name="pricetag" size={32} color={colores.primario} />
                            </View>
                            <Text style={styles.opcionTexto}>Promociones</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Tercera fila de opciones (repetida como en la imagen) */}
                    <View style={styles.opcionesGrid}>
                        <TouchableOpacity 
                            style={styles.opcionItem}
                            onPress={() => navigation.navigate('MisVehiculos')}
                        >
                            <View style={styles.iconoContainer}>
                                <Ionicons name="car" size={32} color={colores.primario} />
                            </View>
                            <Text style={styles.opcionTexto}>Mis Vehículos</Text>
                        </TouchableOpacity>
                        

                        <TouchableOpacity 
                            style={styles.opcionItem}
                            onPress={() => navigation.navigate('Promociones')}
                        >
                            <View style={styles.iconoContainer}>
                                <Ionicons name="pricetag" size={32} color={colores.primario} />
                            </View>
                            <Text style={styles.opcionTexto}>Promociones</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colores.fondo,
    },
    scrollContainer: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    header: {
        marginTop: 20,
        marginBottom: 30,
    },
    saludo: {
        fontSize: 24,
        color: colores.texto,
        fontWeight: '400',
    },
    nombre: {
        fontSize: 32,
        fontWeight: 'bold',
        color: colores.texto,
        marginTop: -5,
    },
    bienvenido: {
        fontSize: 16,
        color: colores.textoSecundario,
        marginTop: 5,
    },
    botonAgregar: {
        backgroundColor: colores.primario,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 18,
        borderRadius: 15,
        marginBottom: 30,
        gap: 10,
        shadowColor: colores.negro,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    textoBotonAgregar: {
        color: colores.blanco,
        fontSize: 18,
        fontWeight: '600',
    },
    accesoRapidoContainer: {
        marginBottom: 20,
    },
    accesoRapidoTitulo: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colores.texto,
        marginBottom: 20,
    },
    opcionesGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    opcionItem: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: colores.blanco,
        borderRadius: 15,
        padding: 20,
        marginHorizontal: 5,
        shadowColor: colores.negro,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    iconoContainer: {
        marginBottom: 10,
    },
    opcionTexto: {
        fontSize: 14,
        color: colores.texto,
        fontWeight: '500',
        textAlign: 'center',
    },
});