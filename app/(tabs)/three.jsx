import EditScreenInfo from '../../components/EditScreenInfo';
import React, {useEffect, useRef, useState} from 'react';
import {Text, View, StyleSheet, SafeAreaView, FlatList, TouchableOpacity, Alert, Pressable, Image, RefreshControl} from 'react-native';
import {Styles} from '../../lib/constants';
import {Icon} from 'react-native-elements';
import {supabase} from '../../lib/initSupabase';
import {useUser} from '../../components/UserContext';
import {Button, Input, ListItem, CheckBox} from 'react-native-elements';
import 'react-native-url-polyfill/auto';
import { Link } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function TabThreeScreen() {
  const {user} = useUser();
  const [todos, setTodos] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const componentMounted = useRef(true);


  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    try {
      const { data, error } = await supabase
        .from('tbl_notifikasi')
        .select('*')
        .order('id', { ascending: false });
      if (error) {
        console.log('error', error);
      } else {
        console.log('tbl_notifikasi: ', data);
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
        .from('tbl_notifikasi')
        .select('*')
        .order('id', {ascending: false});
      if (error) {
        console.log('error', error);
      } else {
        console.log('tbl_notifikasi: ', data);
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
  return (
    <View style={styles.container}>
         <SafeAreaView style={styles.verticallySpaced}>
    {todos.length > 0 ? (
    <FlatList
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      scrollEnabled={true}
      data={todos}
      keyExtractor={item => `${item.id}`}
      renderItem={({ item: todo }) => {
        // Cek jika nilai progress tidak kosong sebelum merender item
        if (todo.judul || todo.notifikasi) {
          return (
            <ListItem bottomDivider>
              <ListItem.Content>
                <View style={[styles.dFlex]}>
                  <View style={{ flexDirection: 'row', paddingLeft: 10 }}>
                    <Text p style={[styles.mtAuto1]}>
                      {todo.judul}
                    </Text>
                  </View>
                </View>
                <Text p style={[styles.mtAuto2]}>
                      {todo.notifikasi}
                  </Text>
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
      <Text style={{textAlign: 'center'}}>Tidak ada pesan.</Text>
    </View>
  )}
</SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: '0%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  verticallySpaced: {
    flex: 1,
    alignSelf: 'stretch',

  },
  mtAuto: {
    textAlign: 'center',
    marginLeft: '25%',
    marginRight: '10%'
  },
  mtAuto1: {
    flexDirection: 'row',
    marginRight: '20%',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
  mtAuto2: {
    flexDirection: 'row',
    paddingLeft: 10,
    fontSize: 14,
  },
  dFlex: {
    flexDirection: 'row',
  },
  centered: {
    marginTop: 270
  }
});
