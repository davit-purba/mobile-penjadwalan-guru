import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet,
         ImageBackground, ScrollView,
        Alert, TouchableOpacity, Pressable, Platform } from 'react-native';
import {Button, Icon } from 'react-native-elements';
import { supabase } from '../../lib/initSupabase';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Link, Tabs } from 'expo-router';
import NetInfo from '@react-native-community/netinfo';


export default function TabOneScreen() {
  const [loading, setLoading] = useState(true)
  const [username, setUsername] = useState('')
  const [deskripsi, setDeskripsi] = useState('')
  const [avatarUrl, setAvatarUrl] = useState('')
  const [refreshing, setRefreshing] = useState(false);
  const [isOnline, setIsOnline] = useState<boolean>(false);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsOnline(state.isConnected ?? false);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    getProfile()
  }, [])

  async function getProfile() {
    try {
      setLoading(true)
      const user = supabase.auth.user()

      if (!user) throw new Error('No user logged in!')

      const { data, error, status } = await supabase
        .from('profiles')
        .select(`username, deskripsi, avatar_url`)
        .eq('id', user.id)
        .single()

      if (error && status !== 406) {
        throw error
      }

      if (data) {
        setUsername(data.username)
        setDeskripsi(data.deskripsi)
        setAvatarUrl(data.avatar_url)
      }
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert(error.message)
      }
    } finally {
      setLoading(false)
    }
  }

  async function updateProfile({
    username,
    deskripsi,
    avatar_url,
  }: {
    username: string
    deskripsi: string
    avatar_url: string
  }) {
    try {
      setLoading(true)
      const user = supabase.auth.user()

      if (!user) throw new Error('No user logged in!')

      const updates = {
        id: user.id,
        username,
        deskripsi,
        avatar_url,
        updated_at: new Date(),
      }

      const { error } = await supabase.from('profiles').upsert(updates)

      if (error) {
        throw error
      }
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert(error.message)
      }
    } finally {
      setLoading(false)
    }
  }
  const handleScroll = (event: any) => {
    const { contentOffset, layoutMeasurement, contentSize } = event.nativeEvent;
    const isScrolledToTop = contentOffset.y <= 0;

    if (isScrolledToTop && !refreshing) {
      refreshData();
    }
  };

  const refreshData = async () => {
    setRefreshing(true);

    try {
      await getProfile();
    } catch (error) {
      console.error('Error refreshing data:', error);
      Alert.alert('Error refreshing data:', error.message);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <View>
 <ScrollView showsVerticalScrollIndicator={false} onScroll={handleScroll} scrollEventThrottle={16}>
  <ImageBackground
    source={require('../../assets/images/bg.png')}
    style={{ flex: 1, width: '100%', height: 180, marginTop: 30 }}
    resizeMode='cover'
  >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <View style= {{marginTop: 7, marginLeft: 7}}>
            <Link href="/profile" asChild>
            <TouchableOpacity>
            <Image
                source={require('../../assets/images/users1.png')}
                style={{ width: 20, height: 20, marginRight: 5, tintColor: '#FFFFFF'}}
                />   
              </TouchableOpacity>            
            </Link>
                </View>

                  <View style={{marginTop: 5, left: 32, position: 'absolute'}}>
                  <Link href="/profile" asChild>
                  <Text style={{ fontSize: 16, color: 'white' }}>Hi, {username || 'Guest'}!</Text>
                  </Link>
              </View>

              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View
                    style={{
                      width: 13,
                      height: 13,
                      borderRadius: 20,
                      backgroundColor: isOnline ? 'green' : 'gray',
                      right: 5,
                      position: 'absolute'
                    }}
                  />
                </View>
    </View>
  </ImageBackground>
  <View style={{  flex: 1, paddingLeft: 10, paddingRight: 10, marginTop: -180, marginBottom: 1 }}>
        <View style={styles.card}>
          <View style={{flexDirection: 'row', justifyContent: 'space-around', padding: 10, marginTop: 15}}>
          <View style={{flexDirection: 'row'}}>
        <Link href="/modal" asChild>
              <Pressable>
                {({ pressed }) => (
                  <Image
                    source={require('../../assets/images/jadwal.png')}
                    // color={Colors[colorScheme ?? 'light'].text}
                    style={{ width: 40, height: 40, marginRight: 15, opacity: pressed ? 0.5 : 1 }}
                  />
                )}
              </Pressable>
            </Link>
            </View>

            <View style={{flexDirection:'row'}}>
            <Link href="/progres" asChild>
              <Pressable>
                {({ pressed }) => (
                  <Image
                    source={require('../../assets/images/progres.png')}
                    // color={Colors[colorScheme ?? 'light'].text}
                    style={{ width: 38, height: 38, marginRight: 15, opacity: pressed ? 0.5 : 1 }}
                  />
                )}
              </Pressable>
            </Link>
            </View>

            </View>

            <View style={{flexDirection: 'row', justifyContent: 'space-around', padding: 10, marginTop: -20}}>
              <Text>Jadwal</Text>
              <Text>Progres</Text>
            </View>

            <View style={{flexDirection: 'row', justifyContent: 'center', padding: 10 }}>
          <View style={{flexDirection: 'row'}}>
        <Link href="/calender" asChild>
              <Pressable>
                {({ pressed }) => (
                  <Image
                    source={require('../../assets/images/calender.png')}
                    // color={Colors[colorScheme ?? 'light'].text}
                    style={{ width: 40, height: 40, marginRight: 'auto', opacity: pressed ? 0.5 : 1 }}
                  />
                )}
              </Pressable>
            </Link>
            </View>

            <View style={{flexDirection:'row'}}>
            {/* <Link href="/imgContent" asChild>
            <Pressable>
                {({ pressed }) => (
                  <Image
                    source={require('../../assets/images/pengingat.png')}
                    // color={Colors[colorScheme ?? 'light'].text}
                    style={{ width: 38, height: 38, marginRight: 15, opacity: pressed ? 0.5 : 1 }}
                  />
                )}
              </Pressable>
            </Link> */}
            </View>
                  
            </View>

            <View style={{flexDirection: 'row', justifyContent: 'center', padding: 10, marginTop: -20, marginBottom: 15}}>
              <Text>Kalender</Text>
              {/* <Text>Pengingat</Text> */}
            </View>

        </View>
      </View>
        <View style={{ flex: 1}}>
            <Text style={{ fontWeight: 'bold',fontSize: 14, marginTop: 'auto', padding: 10, position: 'relative'}}>Terkait</Text>
                    </View>
    <View  style={{backgroundColor: '#FFFFFF', paddingVertical: 20}}>
    <ScrollView horizontal>
      <View style={styles.imageContainer}>
        <Image
          source={require('../../assets/images/hppykidsword.jpg')}
          style={styles.image}
        />
      </View>
      <View style={styles.imageContainer}>
        <Image
          source={require('../../assets/images/freebies.jpg')}
          style={styles.image}
        />
      </View>
      <View style={styles.imageContainer}>
        <Image
          source={require('../../assets/images/11special.jpg')}
          style={styles.image}
        />
      </View>
    </ScrollView>
    </View>
  </ScrollView>

</View>
  );
}

const styles = StyleSheet.create({
logo: {
  width: 40,
  height: 40,
  marginTop: 5,
  marginRight: 5,
},
card : {
  backgroundColor: '#FFFFFF',
  paddingVertical: 'auto',
  borderRadius: 10,
  shadowOpacity: 0.4,
  shadowRadius: 3,
  elevation: 4,
  marginTop: 120
},
card1 : {
  marginTop: 10,
  backgroundColor: '#FFFFFF',
  paddingVertical: 100,
  borderRadius: 10,
  shadowOpacity: 0.4,
  shadowRadius: 3,
  elevation: 4,
},
textHeader: {
 position: 'absolute',
 justifyContent: 'center',
 alignContent: 'center',
 textAlign: 'center',
 borderRadius: 12,
 backgroundColor: 'rgba(218, 112, 214, 0.6)',
 marginTop: 30,
 left: '40%',
 top: '50%',
 center: '50%',
},
imageContainer: {
  justifyContent: 'center',
  alignContent: 'center',
  left: 10,
  alignItems: 'center',
  borderRadius: 20,
  marginRight: 10,
},
image: {
  width: 300,
  height: 200,
  borderRadius: 20,
},
avatar: {
  borderRadius: 100,
  width: 120,
  height: 120,
},

});

