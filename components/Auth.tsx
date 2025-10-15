import React, { useState } from 'react'
import { Alert, StyleSheet, View,  Text, Image, TouchableOpacity, Modal} from 'react-native'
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
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisible1, setModalVisible1] = useState(false);



  const closeImageModal = () => {
    setModalVisible(false);
  };

  const closeImageModal1 = () => {
    setModalVisible1(false);
  };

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
    <View style={styles.background}>
      <View style={[styles.verticallySpaced, { marginTop: 80 }]}>
        <View style={{ alignItems: 'center'}}>
            <Image
                source={require('../assets/images/kodingnext.png')}
                style={{ maxHeight: 70, maxWidth: 150, position: 'absolute',  marginTop: 60}}
                resizeMode='cover'>
                </Image>
            </View>
          <View style={{ marginTop: 140}}>
            <Text style={{ fontSize: 20, fontWeight: 'bold', padding: 0, marginBottom: 10 }}>Login</Text>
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
      </View>
      <View style={{ padding: 10}}>
      <View style={[styles.verticallySpaced, { marginTop: 10 }]}>
        <Button
          title="Continue"
          style={{ backgroundColor: "purple"}}
          disabled={!!loading.length}
          loading={loading === 'LOGIN'}
          onPress={() => handleLogin('LOGIN', email, password)}
        />
      </View>
      <View style={{marginTop: 15, flexDirection: 'row', justifyContent:  'center', alignContent: 'center', alignItems: 'center' }}>
        <Text style={{}}>Don't have an account? </Text>
        <View style={{justifyContent: 'center', alignContent: 'center', alignItems: 'center'}}>
    <View>
      {/*  Start Modal */}

   <TouchableOpacity onPress={() => setModalVisible(true)}>
   <Text style={{fontWeight: 'bold'}}>Register here!</Text>
   </TouchableOpacity>

   <Modal visible={modalVisible} transparent={true}>
     <View style={styles.modalContainer}>
       <View style={styles.modalContent}>
       <View style={styles.background1}>
      <View style={[styles.verticallySpaced, { marginTop: 152 }]}>
        <View style={{ alignItems: 'center'}}>
            <Image
            source={require('../assets/images/kodingnext.png')}
            style={{ maxHeight: 70, maxWidth: 150, position: 'absolute',  marginTop: -40}}
            resizeMode='cover'>
            </Image>
            </View>
          <View style={{ marginTop: 40}}>
            <Text style={{ fontSize: 20, fontWeight: 'bold', padding: 0, marginBottom: 10 }}>Register</Text>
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
          title="Create an account"
          disabled={!!loading.length}
          loading={loading === 'SIGNUP'}
          onPress={() => handleLogin('SIGNUP', email, password)}
        />
        </View>
        <View style={{marginTop: 15, flexDirection: 'row', justifyContent:  'center', alignContent: 'center', alignItems: 'center' }}>
        <Text style={{}}>Already have an account? </Text>
        <TouchableOpacity  onPress={closeImageModal}>
        <Text style={{fontWeight: 'bold'}}>Login here!</Text>
       </TouchableOpacity>
        <View style={{justifyContent: 'center', alignContent: 'center', alignItems: 'center'}}>

          </View>
          </View>
      </View>
    </View>
       </View>
     </View>
   </Modal>

    {/*  End Modal */}
 </View>
 </View>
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
    padding: 43
  },
  verticallySpacedd: {
    paddingTop: 4,
    marginBottom: -20,
    alignSelf: 'stretch',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  closeButton: {
    position: 'absolute',
    top: 20,
    right: 20,
  },
  modalContent: {

    flex: 1
  },
  background: {
    flex: 1,
    backgroundColor: 'rgba(249, 19, 147, 0.2)',
  },
  background1: {
    flex: 1,
    backgroundColor: 'rgba(249, 19, 147, 0.2)',
  },
})