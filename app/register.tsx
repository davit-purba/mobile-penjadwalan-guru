import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/initSupabase';
import { StyleSheet, View, Alert, Image, Platform, TouchableOpacity, Modal, Text } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Ionicons } from '@expo/vector-icons'; 

export default function Register() {
  const [uploading, setUploading] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const closeImageModal = () => {
    setModalVisible(false);
  };

 

  return (
      <View style={{justifyContent: 'center', alignContent: 'center', alignItems: 'center'}}>
       <View>
      <TouchableOpacity onPress={() => setModalVisible(true)}>
      </TouchableOpacity>
      <Modal visible={modalVisible} transparent={false}>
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
    backgroundColor: 'rgba(0, 0, 0,)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 1,
  },
  modalContent: {
    width: '99%',
    height: '90%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
