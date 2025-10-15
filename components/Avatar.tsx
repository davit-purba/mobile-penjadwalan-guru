import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/initSupabase';
import { StyleSheet, View, Alert, Image, Platform, TouchableOpacity, Modal, Text } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Ionicons } from '@expo/vector-icons'; 


interface Props {
  size: number;
  url: string | null;
  onUpload: (filePath: string) => void;
}

const noImages = () => {
  return (
    <View>
      <Image
        source={require('../assets/images/user.jpg')}
        style={{    
          borderRadius: 100,
          width: 120,
          height: 120,}}
        />
    </View>
  )
}

export default function Avatar({ url, size = 150, onUpload }: Props) {
  const [uploading, setUploading] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const closeImageModal = () => {
    setModalVisible(false);
  };

  useEffect(() => {
    if (url) downloadImage(url);
  }, [url]);

  async function downloadImage(path: string) {
    try {
      const { data, error } = await supabase.storage.from('avatars').download(path);

      if (error) {
        throw error;
      }

      const fr = new FileReader();
      fr.readAsDataURL(data);
      fr.onload = () => {
        setAvatarUrl(fr.result as string);
      };
    } catch (error) {
      if (error instanceof Error) {
        console.log('Error downloading image: ', error.message);
      }
    }
  }

  async function handleChooseImage() {
    try {
      setUploading(true);

      let result;

      if (Platform.OS === 'web') {
        result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          aspect: [4, 3],
          quality: 1,
        });
      } else {
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (permissionResult.granted === false) {
          throw new Error('Permission to access camera roll is required!');
        }

        result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          aspect: [4, 3],
          quality: 1,
        });
      }

      if (!result.canceled) {
        const photo = {
          uri: result.assets[0].uri,
          type: 'image/jpeg', // or result.assets[0].type
          name: `avatar.${Platform.OS === 'ios' ? 'jpg' : 'jpeg'}`,
        };

        const formData = new FormData();
        formData.append('file', photo);

        const filePath = `${Math.random()}.jpeg`; // or .jpg based on the file extension

        const { error } = await supabase.storage.from('avatars').upload(filePath, formData);

        if (error) {
          throw error;
        }

        onUpload(filePath);
      }
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert('Error', error.message);
      } else {
        console.error(error);
      }
    } finally {
      setUploading(false);
    }
  }

  return (
      <View style={{justifyContent: 'center', alignContent: 'center', alignItems: 'center'}}>
       <View>
      <TouchableOpacity onPress={() => setModalVisible(true)}>
        {avatarUrl ? (
          <Image
            source={{ uri: avatarUrl }}
            accessibilityLabel="Avatar"
            style={[styles.avatar]}
          />
        ) : (
          <View style={[styles.avatar]}>
            {noImages()}
          </View>
        )}
      </TouchableOpacity>
      <Modal visible={modalVisible} transparent={true}>
        <View style={styles.modalContainer}>
          <TouchableOpacity style={styles.closeButton} onPress={closeImageModal}>
            <FontAwesome name="times-circle" size={24} color="white" />
          </TouchableOpacity>
          <View style={styles.modalContent}>
              {avatarUrl ? (
              <Image
                source={{ uri: avatarUrl }}
                style={{width: '100%', height: '100%', resizeMode: 'contain' }}
              />
            ) : (
              <View style={{}}>
                <Text style={{ color: '#FFFFFF',}}>Tidak ada Profil</Text>
              </View>
            )}
          </View>
        </View>
      </Modal>
      <View style={{  position: 'absolute', marginTop: 94, paddingHorizontal: 40  }}>
        <TouchableOpacity>
          <Ionicons
            name="camera-sharp"
            size={40}
            onPress={handleChooseImage}
            color="black"
            style={{}}
          />
        </TouchableOpacity>
      </View>
    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    borderRadius: 100,
    width: 120,
    height: 120,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 20,
    right: 10,
    zIndex: 1,
  },
  modalContent: {
    width: '99%',
    height: '90%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
