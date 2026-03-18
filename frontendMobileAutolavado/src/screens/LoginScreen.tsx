import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/types';
import { colores } from '../constants/colores';

type LoginScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Login'>;

export default function LoginScreen() {
    const navigation = useNavigation<LoginScreenNavigationProp>();
    const [correo, setCorreo] = useState('');
    const [contraseña, setContraseña] = useState('');

    const handleLogin = () => {
        // Aquí iría la lógica de autenticación
        navigation.navigate('Home');
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <StatusBar style="dark" />
            <ScrollView contentContainerStyle={styles.scrollContainer}>

                {/* Tarjeta blanca que contiene todo el formulario */}
                <View style={styles.tarjeta}>

                    <Text style={styles.tituloPrincipal}>UTXJ Autolavado</Text>
                    <Text style={styles.bienvenido}>Bienvenidos</Text>
                    <Text style={styles.iniciaSesion}>Inicia sesión</Text>

                    {/* Campo Correo */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Correo</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="correo@ejemplo.com"
                            placeholderTextColor={colores.placeholder}
                            value={correo}
                            onChangeText={setCorreo}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>

                    {/* Campo Contraseña */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Contraseña</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="********"
                            placeholderTextColor={colores.placeholder}
                            value={contraseña}
                            onChangeText={setContraseña}
                            secureTextEntry
                        />
                    </View>

                    {/* Botón Entrar */}
                    <TouchableOpacity style={styles.botonEntrar} onPress={handleLogin}>
                        <Text style={styles.textoBotonEntrar}>Entrar</Text>
                    </TouchableOpacity>

                    {/* Texto para crear cuenta */}
                    <View style={styles.crearCuentaContainer}>
                        <Text style={styles.textoCrearCuenta}>¿Aún no tienes una cuenta?</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                            <Text style={styles.enlaceCrearCuenta}> Click para crear cuenta</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colores.container, 
    },
    scrollContainer: {
        flexGrow: 1,
        justifyContent: 'center',
        paddingHorizontal: 20, // Reducido un poco el padding horizontal
    },
    tituloPrincipal: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colores.primario,
        textAlign: 'center',
        marginBottom: 30, // Reducido un poco
    },
    tarjeta: {
        backgroundColor: colores.blanco,
        borderRadius: 20, // Bordes redondeados
        padding: 25, // Espaciado interno
        shadowColor: colores.negro,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5, // Sombra en Android
        width: '100%',
    },
    bienvenido: {
        fontSize: 32,
        fontWeight: 'bold',
        color: colores.texto, // Cambiado de negro a texto
        marginBottom: 5,
    },
    iniciaSesion: {
        fontSize: 18,
        color: colores.textoSecundario,
        marginBottom: 25, // Aumentado un poco
    },
    inputContainer: {
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        color: colores.texto,
        marginBottom: 8,
        fontWeight: '500',
    },
    input: {
        borderWidth: 1,
        borderColor: colores.inputBorde,
        borderRadius: 10,
        padding: 15,
        fontSize: 16,
        backgroundColor: colores.inputFondo,
    },
    botonEntrar: {
        backgroundColor: colores.primario,
        padding: 18,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 10, // Reducido
        marginBottom: 20, // Reducido
    },
    textoBotonEntrar: {
        color: colores.blanco,
        fontSize: 18,
        fontWeight: 'bold',
    },
    crearCuentaContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 5,
        marginBottom: 5,
    },
    textoCrearCuenta: {
        color: colores.texto,
        fontSize: 14,
    },
    enlaceCrearCuenta: {
        color: colores.enlace,
        fontSize: 14,
        fontWeight: 'bold',
    },
});