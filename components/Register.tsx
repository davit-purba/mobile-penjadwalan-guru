import React, { useState } from 'react'
import { Alert, StyleSheet, View,  Text, Image} from 'react-native'
import { Styles } from '../lib/constants'
import { supabase } from '../lib/initSupabase'
import { Icon } from 'react-native-elements'
import  FontAwesome from '@expo/vector-icons/FontAwesome'
import { AntDesign } from '@expo/vector-icons';
import { Link } from 'expo-router'
import { Button, Input } from 'react-native-elements'

export default function Auth() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState('')
  const [showPassword, setShowPassword] = useState(false);


  const handleLogin = async (type: string, email: string, password: string) => {
    setLoading(type)
    const { error, user } =
      type === 'LOGIN'
        ? await supabase.auth.signIn({ email, password })
        : await supabase.auth.signUp({ email, password })
    if (!error && user && type === 'SIGNUP') {
    Alert.alert('Check your email for the login link!');
    }
    if (error) {
        Alert.alert(error.message);
    }
    setLoading('');
  }

  return (
    <View>
      <View style={[styles.verticallySpaced, { marginTop: 80 }]}>
        <View style={{ alignItems: 'center'}}>
            <Image
            source={require('../assets/images/kodingnext.png')}
            style={{ maxHeight: 70, maxWidth: 150, position: 'absolute',  marginTop: 60}}
            resizeMode='cover'>
            </Image>
            </View>
          <View style={{ marginTop: 120}}>
            <Text style={{ fontSize: 20, fontWeight: 'bold', padding: 10 }}>Login</Text>
        <Input
          label="Email"
          leftIcon={{ type: 'font-awesome', name: 'envelope' }}
          onChangeText={(text) => setEmail(text)}
          value={email}
          placeholder="email@address.com"
          autoCapitalize={'none'}
        />
      </View>
      <View style={styles.verticallySpacedd}>
        <Input
          label="Password"
          leftIcon={{type: 'font-awesome', name: 'lock'}}
          onChangeText={text => setPassword(text)}
          value={password}
          secureTextEntry={!showPassword}
          placeholder="Password"
          autoCapitalize={'none'}
          rightIcon={
            <Icon
              name={showPassword ? 'eye-slash' : 'eye'}
              type='font-awesome'
              onPress={() => setShowPassword(!showPassword)}
            />
          }
        />
      </View>
      <View style={{flexDirection: 'row' }}>
      <AntDesign name="exclamationcircleo" size={15} color="red" style={{left: 10}} />
        <Text style={{left: 15}}>Sandi harus terdiri dari minimal 6 karakter.</Text>
        </View>
      </View>
      <View style={{ padding: 10}}>
      <View style={styles.verticallySpaced}>
        <Button
          title="Sign up"
          disabled={!!loading.length}
          loading={loading === 'SIGNUP'}
          onPress={() => handleLogin('SIGNUP', email, password)}
        />
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
    padding: Styles.spacing,
  },
  verticallySpaced: {
    paddingTop: 4,
    paddingBottom: 4,
    alignSelf: 'stretch',
  },
  verticallySpacedd: {
    paddingTop: 4,
    marginBottom: -20,
    alignSelf: 'stretch',
  },
})