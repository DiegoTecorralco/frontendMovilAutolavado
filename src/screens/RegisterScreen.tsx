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

type RegisterScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Register'>;

export default function RegisterScreen() {
    const navigation = useNavigation<RegisterScreenNavigationProp>();
    const [nombre, setNombre] = useState('');
    const [correo, setCorreo] = useState('');
    const [contraseña, setContraseña] = useState('');

    const handleRegister = () => {
        // Aquí iría la lógica de registro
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
                    <Text style={styles.registrate}>Registrate</Text>

                    {/* Campo Nombre */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Nombre</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Tu nombre completo"
                            placeholderTextColor={colores.placeholder}
                            value={nombre}
                            onChangeText={setNombre}
                        />
                    </View>

                    {/* Campo Correo electrónico */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Correo electrónico</Text>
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
                    <TouchableOpacity style={styles.botonEntrar} onPress={handleRegister}>
                        <Text style={styles.textoBotonEntrar}>Entrar</Text>
                    </TouchableOpacity>

                    {/* Texto para iniciar sesión */}
                    <View style={styles.crearCuentaContainer}>
                        <Text style={styles.textoCrearCuenta}>¿Ya tienes una cuenta?</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text style={styles.enlaceCrearCuenta}> Click para iniciar sesión</Text>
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
        paddingHorizontal: 20,
    },
    tarjeta: {
        backgroundColor: colores.blanco,
        borderRadius: 20,
        padding: 25,
        shadowColor: colores.negro,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
        width: '100%',
    },
    tituloPrincipal: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colores.primario,
        textAlign: 'center',
        marginBottom: 30,
    },
    bienvenido: {
        fontSize: 32,
        fontWeight: 'bold',
        color: colores.texto,
        marginBottom: 5,
    },
    registrate: {
        fontSize: 18,
        color: colores.textoSecundario,
        marginBottom: 25,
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
        marginTop: 10,
        marginBottom: 20,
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