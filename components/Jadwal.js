import React, {useEffect, useRef, useState} from 'react';
import {View, StyleSheet, SafeAreaView,TextInput, FlatList, Modal,TouchableOpacity, Alert, Pressable, Image, RefreshControl, ScrollView} from 'react-native';
import {Styles} from '../lib/constants';
import {Icon, Text} from 'react-native-elements';
import {supabase} from '../lib/initSupabase';
import {useUser} from './UserContext';
import {Button, Input, ListItem, CheckBox} from 'react-native-elements';
import 'react-native-url-polyfill/auto';
import { Link } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Picker from '@react-native-picker/picker';


export default function List() {
  const {user} = useUser();
  const [todos, setTodos] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const componentMounted = useRef(true);
  const [searchText, setSearchText] = useState('');
  const [filteredTodos, setFilteredTodos] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [newHariText, setNewHariText] = useState('');
  const [newPelajaranText, setNewPelajaranText] = useState('');
  const [newWaktuText, setNewWaktuText] = useState('');
  const [newGuruText, setNewGuruText] = useState('');


  const closeImageModal = () => {
    setModalVisible(false);
  };


  const handleSearch = (text) => {
    setSearchText(text);
    const filteredTodos = todos.filter(todo => {
      const hari = todo.hari ? todo.hari.toLowerCase() : '';
      const pelajaran = todo.pelajaran ? todo.pelajaran.toLowerCase() : '';
      const waktu = todo.waktu ? todo.waktu.toLowerCase() : '';
      const guru = todo.guru ? todo.guru.toLowerCase() : '';
  
      return (
        hari.includes(text.toLowerCase()) ||
        pelajaran.includes(text.toLowerCase()) ||
        waktu.includes(text.toLowerCase()) ||
        guru.includes(text.toLowerCase())
      );
    });
    setFilteredTodos(filteredTodos);
  };

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    try {
      const { data, error } = await supabase
        .from('tbl_jadwal')
        .select('*')
        .order('id', { ascending: false });
      if (error) {
        console.log('error', error);
      } else {
        console.log('tbl_jadwal: ', data);
        setTodos(data);
      }
    } catch (error) {
      console.error('Error refreshing data:', error);
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const fetchTodos = async () => {
      const {data, error} = await supabase
        .from('tbl_jadwal')
        .select('*')
        .order('id', {ascending: false});
      if (error) {
        console.log('error', error);
      } else {
        console.log('tbl_jadwal: ', data);
        setTodos(data);
      }
    };
    if (componentMounted.current) {
      fetchTodos();
    }

    return () => {
      componentMounted.current = false;
    };
  }, []);

  const confirmDelete = (id) => {
    Alert.alert(
      'Confirm Deletion',
      'Are you sure you want to delete this jadwal?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          onPress: () => deleteTodo(id),
          style: 'destructive',
        },
      ]
    );
  };
  const deleteTodo = async id => {
    const {error} = await supabase.from('tbl_jadwal').delete().eq('id', id);
    if (error) {
      console.log('error', error);
    } else {
      setTodos(todos.filter(x => x.id !== Number(id)));
    }
  };
  const addTodo = async (hariText, pelajaranText, waktuText, guruText) => {
    const hari = hariText.trim();
    const pelajaran = pelajaranText.trim();
    const waktu = waktuText.trim();
    const guru = guruText.trim();
    console.log('new hari:', hari);
    console.log('new pelajaran:', pelajaran);
    console.log('new waktu:', waktu);
    console.log('new guru:', guru);

    if (!hari || !pelajaran || !waktu || !guru) {
        Alert.alert ('Failed', 'Failed to add new schedule. All fields must be filled in');
    } else {
      const {data: todo, error} = await supabase
        .from('tbl_jadwal')
        .insert({hari, pelajaran, waktu, guru, user_id: user.id})
        .single();
      if (error) {
        console.log(error.message);
      } else {
        setTodos([todo, ...todos]);
        setNewHariText('');
        setNewPelajaranText('');
        setNewWaktuText('');
        setNewGuruText('');
        Alert.alert (
          'Succesfully!', 'The new schedule has been successfully created.'
        )
      }
    }
  };
  return (
    <View style={{}}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Icon name="search" size={25} color="#000" style={{ alignItems: 'center', backgroundColor:'#FFFFFF', paddingVertical: 12, paddingHorizontal: 10 }} />
      <TextInput
        placeholder="Search...                                                                                                      "
        onChangeText={text => handleSearch(text)}
        value={searchText}
        style={{
          backgroundColor: '#FFFFFF',
          borderWidth: 1,
          borderColor: '#FFFFFF',
          paddingVertical: 10,
          marginBottom: 2,
          paddingRight: 60
        }}
      />
      </View>
      <SafeAreaView  style={styles.verticallySpaced}>
        {todos.length > 0 ? (
        <FlatList
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          scrollEnabled={true}
          data={searchText ? filteredTodos : todos}
          // data={todos}
          keyExtractor={item => `${item.id}`}
          renderItem={({ item: todo }) => {
            if ( todo.hari || todo.pelajaran || todo.waktu || todo.guru ) {
              return (
            <ListItem bottomDivider>
              <ListItem.Content>
                <View style={[styles.dFlex]}>
                  <Text style={{fontWeight: 'bold'}}>Hari : {''}
                  <Text p style={[styles.mtAuto]}>
                    {todo.hari}
                    </Text>
                  </Text>
                  <Text style={{fontWeight: 'bold'}}>Pelajaran : {''}
                  <Text p style={[styles.mtAuto]}>
                    {todo.pelajaran}
                    </Text>
                  </Text>
                  <Text style={{fontWeight: 'bold'}}>Waktu : {''}
                  <Text p style={[styles.mtAuto]}>
                    {todo.waktu}
                  </Text>
                  </Text>
                  <Text style={{fontWeight: 'bold'}}>Guru : {''}
                  <Text p style={[styles.mtAuto]}>
                    {todo.guru}
                  </Text>
                  </Text>
                    <View style={{ position: 'absolute', marginLeft: '95%'}}>
                    <TouchableOpacity
                      onPress={() => confirmDelete(todo.id)}
                      style={{ backgroundColor: 'red', height: 18, width: 18 }}
                    >
                      <Text style={{textAlign: 'center', fontWeight: 'bold'}}>X</Text>
                    </TouchableOpacity>
                    </View>
                </View>
              </ListItem.Content>
            </ListItem>
              );
            } else {
              return null;
            }
          
          }}
        />
        ) : (
          <View style={styles.centered}>
            <Text style={{textAlign: 'center'}}>Memuat...</Text>
          </View>
        )}

            <View style={{ position: 'absolute', marginTop: '140%', right: '20%'}}>

                <TouchableOpacity onPress={() => setModalVisible(true)}>     
                    <Image
                        source={require("../assets/images/plus.png")}
                        style={{height: 50, width: 50, backgroundColor: 'rgba(249, 0, 255, 0.9)', borderRadius: 25, position: 'absolute'}}
                        resizeMode='cover'>
                    </Image>
                </TouchableOpacity>
                <Modal visible={modalVisible} onRequestClose={closeImageModal} transparent={true}>
        <View style={styles.modalContainer}>
          <TouchableOpacity style={styles.closeButton} onPress={closeImageModal}>
            <FontAwesome name="times-circle" size={24} color="white" />
          </TouchableOpacity>
            <View style={styles.modalContent}>
              <View style={[styles.verticallySpacedd, styles.mt20]}>
              <Input
                  autoFocus
                  onChangeText={text => setNewHariText(text)}
                  value={newHariText}
                  placeholder='Hari'
                />
                  <Input
                  autoFocus
                  onChangeText={text => setNewPelajaranText(text)}
                  value={newPelajaranText}
                  placeholder='Pelajaran'
                />
                  <Input
                  autoFocus
                  onChangeText={text => setNewWaktuText(text)}
                  value={newWaktuText}
                  placeholder='Waktu'
                />
                  <Input
                  autoFocus
                  onChangeText={text => setNewGuruText(text)}
                  value={newGuruText}
                  placeholder='Guru'
                />
                <View style={{ padding: 10 }}>
                <Button
                    title="Add" 
                    onPress={() => addTodo(newHariText, newPelajaranText, newWaktuText, newGuruText)}
                    />
                    </View>
              </View>
            </View>
        </View>
      </Modal>
            </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
    padding: Styles.spacing,
  },
  verticallySpaced: {
    alignSelf: 'stretch',
  },
  mt20: {
    marginTop: 20,
    padding: 10,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    margin: 10
  },
  mtAuto: {
    margin: 'auto',
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center'
  },
  dFlex: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  centered: {
    marginTop: 270
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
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
  verticallySpacedd: {
    alignSelf: 'stretch',
    padding: 10,
  },
});