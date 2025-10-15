import { useState, useEffect } from 'react'
import { supabase } from '../lib/initSupabase'
import { StyleSheet, View, Alert, Text, Modal,  TouchableOpacity} from 'react-native'
import { Button, Input } from 'react-native-elements'
import Avatar from './Avatar'
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Link } from 'expo-router'

export default function Account() {
  const [loading, setLoading] = useState(true)
  const [username, setUsername] = useState('')
  const [deskripsi, setDeskripsi] = useState('')
  const [avatarUrl, setAvatarUrl] = useState('')
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedOption, setSelectedOption] = useState('');

  const toggleModal = () => {
    setIsModalVisible(!isModalVisible);
  };

  const handleOptionSelect = (option: string) => {
    setSelectedOption(option);
    toggleModal();
  };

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

      const existingProfile = await supabase
      .from('profiles')
      .select('id')
      .neq('id', user.id)
      .eq('username', username)
      .single();

    if (existingProfile.data) {
      throw new Error('Username already in use');
    }
    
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
      Alert.alert('Profile berhasil disimpan!')
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert(error.message)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
       <View>
       <TouchableOpacity onPress={toggleModal}>
        <FontAwesome name="ellipsis-v" size={20} color="black" style={{marginTop: 10, left: '95%'}}/>
      </TouchableOpacity>
      <View style={styles.container}>
      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={toggleModal}>
        <View
          style={{
            flex: 1,
            marginTop: 90,
            alignItems: 'flex-end',
            right: 13
          }}>
          <View style={{ backgroundColor: 'white', paddingVertical: 10, paddingHorizontal: 25 }}>
            <TouchableOpacity 
                onPress={() => {
                  Alert.alert(
                      "Confirmation",
                      "Are you sure you want to log out?",
                  [
                      {
                      text: 'Cancel',
                      style: 'cancel',
                      },
                      {
                      text: 'Yes',
                      onPress: () => {
                          supabase.auth.signOut();
                      },
                      },
                  ],
                  { cancelable: false }
                  );
              }}>
              <Text style={{ fontWeight: '600', fontSize: 14}}>Keluar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      <View>
        <Avatar
          size={200}
          url={avatarUrl}
          onUpload={(url: string) => {
            setAvatarUrl(url)
            updateProfile({ username, deskripsi, avatar_url: url })
          }}
        />
      </View>
      {/* ... */}
    </View>
      <View style={[styles.verticallySpaced, styles.mt20]}>
        <Input label="Username" value={username || ''} onChangeText={(text) => setUsername(text)} />
      </View>
      <View style={styles.verticallySpaced}>
        <Input label="Deskripsi" value={deskripsi || ''} onChangeText={(text) => setDeskripsi(text)} />
      </View>

      <View style={[styles.verticallySpaced, styles.mt20]}>
        <TouchableOpacity>
        <Button
          title={'Simpan'}
          // title={loading ? 'Loading ...' : 'Simpan'}
          onPress={() => updateProfile({ username, deskripsi, avatar_url: avatarUrl })}
          // disabled={loading}
        />
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginTop: 70,
    padding: 12,
  },
  verticallySpaced: {
    paddingTop: 4,
    paddingBottom: 4,
    alignSelf: 'stretch',
  },
  mt20: {
    marginTop: 20,
  },
  closeButton: {
    position: 'absolute',
    top: 20,
    right: 10,
    zIndex: 1,
  },
})
