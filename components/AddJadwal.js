import React, {useEffect, useRef, useState} from 'react';
import {View, StyleSheet, SafeAreaView, FlatList, TouchableOpacity, Alert} from 'react-native';
import {Styles} from '../lib/constants';
import {Icon, Text} from 'react-native-elements';
import {supabase} from '../lib/initSupabase';
import {useUser} from './UserContext';
import {Button, Input, ListItem, CheckBox} from 'react-native-elements';
import 'react-native-url-polyfill/auto';

export default function TodoList() {
  const {user} = useUser();
  const [todos, setTodos] = useState([]);
  const [newHariText, setNewHariText] = useState('');
  const [newPelajaranText, setNewPelajaranText] = useState('');
  const [newWaktuText, setNewWaktuText] = useState('');
  const [newGuruText, setNewGuruText] = useState('');

  const componentMounted = useRef(true);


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
    <View>
      <View style={{}}>
      </View>
      <View style={[styles.verticallySpaced, styles.mt20]}>
        <Input
          autoFocus
          label="Tambah Jadwal Baru"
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
        <View style={{ padding: 10}}>
        <Button
            title="Add" 
            onPress={() => addTodo(newHariText, newPelajaranText, newWaktuText, newGuruText)}
            />
            </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
    padding: Styles.spacing,
  },
  verticallySpaced: {
    alignSelf: 'stretch',
  },
  mt20: {
    padding: 10,
    backgroundColor: '#FFFFFF'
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
});