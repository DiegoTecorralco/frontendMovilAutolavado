import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    SafeAreaView,
    Switch,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/types';
import { colores } from '../constants/colores';

type PerfilScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Perfil'>;

// Definir tipos para las opciones
type OpcionItem = {
    id: number;
    icon: string;
    label: string;
    type?: 'switch' | 'navigation';
    value?: string | boolean;
    screen?: keyof RootStackParamList;
    onValueChange?: (value: boolean) => void;
};

type Seccion = {
    seccion: string;
    items: OpcionItem[];
};

export default function PerfilScreen() {
    const navigation = useNavigation<PerfilScreenNavigationProp>();
    const [notificaciones, setNotificaciones] = useState(true);
    const [modoOscuro, setModoOscuro] = useState(false);

    // Opciones del perfil organizadas por secciones
    const opcionesPerfil: Seccion[] = [
        {
            seccion: 'Cuenta',
            items: [
                { id: 1, icon: 'person-outline', label: 'Información personal', screen: 'Perfil' },
                { id: 2, icon: 'car-outline', label: 'Mis vehículos', screen: 'MisVehiculos' },
                { id: 3, icon: 'card-outline', label: 'Métodos de pago', screen: 'Perfil' },
            ]
        },
        {
            seccion: 'Preferencias',
            items: [
                { 
                    id: 4, 
                    icon: 'notifications-outline', 
                    label: 'Notificaciones', 
                    type: 'switch', 
                    value: notificaciones, 
                    onValueChange: setNotificaciones 
                },
                { 
                    id: 5, 
                    icon: 'moon-outline', 
                    label: 'Modo oscuro', 
                    type: 'switch', 
                    value: modoOscuro, 
                    onValueChange: setModoOscuro 
                },
                { id: 6, icon: 'language-outline', label: 'Idioma', value: 'Español', screen: 'Perfil' },
            ]
        },
        {
            seccion: 'Soporte',
            items: [
                { id: 7, icon: 'help-circle-outline', label: 'Centro de ayuda', screen: 'Perfil' },
                { id: 8, icon: 'document-text-outline', label: 'Términos y condiciones', screen: 'Perfil' },
                { id: 9, icon: 'shield-checkmark-outline', label: 'Política de privacidad', screen: 'Perfil' },
            ]
        }
    ];

    // Función para manejar la navegación
    const handleNavigation = (screen?: keyof RootStackParamList) => {
        if (screen) {
            navigation.navigate(screen);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar style="dark" />
            <ScrollView 
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContainer}
            >
                {/* Header con título */}
                <View style={styles.header}>
                    <Text style={styles.titulo}>Mi Perfil</Text>
                </View>

                {/* Foto de perfil y nombre */}
                <View style={styles.perfilHeader}>
                    <View style={styles.fotoContainer}>
                        <View style={styles.fotoPlaceholder}>
                            <Ionicons name="person" size={50} color={colores.blanco} />
                        </View>
                        <TouchableOpacity style={styles.editarFoto}>
                            <Ionicons name="camera" size={16} color={colores.blanco} />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.nombreUsuario}>Teco </Text>
                    <Text style={styles.emailUsuario}>tecorralco@email.com</Text>
                </View>

                {/* Estadísticas rápidas */}
                <View style={styles.estadisticasContainer}>
                    <View style={styles.estadisticaItem}>
                        <Text style={styles.estadisticaNumero}>12</Text>
                        <Text style={styles.estadisticaLabel}>Lavados</Text>
                    </View>
                    <View style={styles.estadisticaDivider} />
                    <View style={styles.estadisticaItem}>
                        <Text style={styles.estadisticaNumero}>3</Text>
                        <Text style={styles.estadisticaLabel}>Vehículos</Text>
                    </View>
                    <View style={styles.estadisticaDivider} />
                    <View style={styles.estadisticaItem}>
                        <Text style={styles.estadisticaNumero}>2</Text>
                        <Text style={styles.estadisticaLabel}>Promociones</Text>
                    </View>
                </View>

                {/* Opciones del perfil por secciones */}
                {opcionesPerfil.map((seccion, index) => (
                    <View key={index} style={styles.seccionContainer}>
                        <Text style={styles.seccionTitulo}>{seccion.seccion}</Text>
                        <View style={styles.seccionCard}>
                            {seccion.items.map((item) => (
                                <TouchableOpacity
                                    key={item.id}
                                    style={styles.opcionItem}
                                    onPress={() => handleNavigation(item.screen)}
                                    disabled={item.type === 'switch'}
                                >
                                    <View style={styles.opcionLeft}>
                                        <Ionicons name={item.icon as any} size={22} color={colores.primario} />
                                        <Text style={styles.opcionLabel}>{item.label}</Text>
                                    </View>
                                    
                                    {item.type === 'switch' ? (
                                        <Switch
                                            trackColor={{ false: colores.grisClaro, true: colores.primario }}
                                            thumbColor={colores.blanco}
                                            ios_backgroundColor={colores.grisClaro}
                                            onValueChange={(value) => item.onValueChange?.(value)}
                                            value={item.value as boolean}
                                        />
                                    ) : item.value ? (
                                        <View style={styles.opcionRight}>
                                            <Text style={styles.opcionValor}>{item.value as string}</Text>
                                            <Ionicons name="chevron-forward" size={18} color={colores.gris} />
                                        </View>
                                    ) : (
                                        <Ionicons name="chevron-forward" size={18} color={colores.gris} />
                                    )}
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                ))}

                {/* Botón de cerrar sesión */}
                <TouchableOpacity style={styles.botonCerrarSesion}>
                    <Ionicons name="log-out-outline" size={22} color={colores.error} />
                    <Text style={styles.textoCerrarSesion}>Cerrar sesión</Text>
                </TouchableOpacity>

                {/* Versión de la app */}
                <Text style={styles.versionText}>Versión 1.0.0</Text>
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
        paddingBottom: 30,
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
    perfilHeader: {
        alignItems: 'center',
        backgroundColor: colores.blanco,
        paddingVertical: 25,
        borderBottomWidth: 1,
        borderBottomColor: colores.grisClaro,
    },
    fotoContainer: {
        position: 'relative',
        marginBottom: 15,
    },
    fotoPlaceholder: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: colores.primario,
        justifyContent: 'center',
        alignItems: 'center',
    },
    editarFoto: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: colores.secundario,
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: colores.blanco,
    },
    nombreUsuario: {
        fontSize: 22,
        fontWeight: 'bold',
        color: colores.texto,
        marginBottom: 5,
    },
    emailUsuario: {
        fontSize: 14,
        color: colores.textoSecundario,
    },
    estadisticasContainer: {
        flexDirection: 'row',
        backgroundColor: colores.blanco,
        paddingVertical: 20,
        paddingHorizontal: 30,
        marginTop: 1,
        borderBottomWidth: 1,
        borderBottomColor: colores.grisClaro,
    },
    estadisticaItem: {
        flex: 1,
        alignItems: 'center',
    },
    estadisticaNumero: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colores.primario,
        marginBottom: 5,
    },
    estadisticaLabel: {
        fontSize: 12,
        color: colores.textoSecundario,
    },
    estadisticaDivider: {
        width: 1,
        backgroundColor: colores.grisClaro,
    },
    seccionContainer: {
        marginTop: 20,
        paddingHorizontal: 20,
    },
    seccionTitulo: {
        fontSize: 16,
        fontWeight: '600',
        color: colores.textoSecundario,
        marginBottom: 10,
        marginLeft: 5,
    },
    seccionCard: {
        backgroundColor: colores.blanco,
        borderRadius: 15,
        overflow: 'hidden',
        shadowColor: colores.negro,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    opcionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 15,
        paddingHorizontal: 15,
        borderBottomWidth: 1,
        borderBottomColor: colores.grisClaro,
    },
    opcionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    opcionLabel: {
        fontSize: 16,
        color: colores.texto,
    },
    opcionRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    opcionValor: {
        fontSize: 14,
        color: colores.textoSecundario,
    },
    botonCerrarSesion: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colores.blanco,
        marginTop: 30,
        marginHorizontal: 20,
        paddingVertical: 15,
        borderRadius: 15,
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
    textoCerrarSesion: {
        fontSize: 16,
        fontWeight: '600',
        color: colores.error,
    },
    versionText: {
        textAlign: 'center',
        marginTop: 20,
        fontSize: 12,
        color: colores.gris,
    },
});