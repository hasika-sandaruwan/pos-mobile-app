import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import API from "../services/api";

export default function Signup() {
    const router = useRouter();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSignup = async () => {
        try {
            await API.post('/auth/signup', {
                name, email, password
            });

            router.replace('/(auth)/login');
        } catch (error) {
            console.log(error);

        }
    }

    return (
        <View style={styles.container}>
            <TextInput placeholder="Name" style={styles.input} onChangeText={setName} />
            <TextInput placeholder="Email" style={styles.input} onChangeText={setEmail} />
            <TextInput placeholder="Password" secureTextEntry style={styles.input} onChangeText={setPassword} />

            <Button title='Signup' onPress={handleSignup} />
            <Text style={{ ...styles.text, marginTop: 10, marginBottom: 10 }}>OR</Text>
            <Button title='Already have an Account?' onPress={() => {
                router.replace('/(auth)/login');
            }} />

        </View>
    )
}

const styles = StyleSheet.create({
    text: {
        color: 'red',
        textAlign: 'center'
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20
    },
    input: {
        borderWidth: 1,
        padding: 10,
        marginBottom: 15
    }
})