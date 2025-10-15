import React, {useEffect, useRef, useState} from 'react';
import {View, StyleSheet, SafeAreaView, FlatList, TouchableOpacity, Alert, Pressable, Image, RefreshControl} from 'react-native';
import {Styles} from '../lib/constants';
import {Icon, Text} from 'react-native-elements';
import {supabase} from '../lib/initSupabase';
import {useUser} from './UserContext';
import {Button, Input, ListItem, CheckBox} from 'react-native-elements';
import 'react-native-url-polyfill/auto';
import { Link } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function ProgressList() {
  const {user} = useUser();
  const [todos, setTodos] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const componentMounted = useRef(true);


  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    try {
      const { data, error } = await supabase
        .from('tbl_progress')
        .select('*')
        .order('id', { ascending: false });
      if (error) {
        console.log('error', error);
      } else {
        console.log('tbl_progress: ', data);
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
        .from('tbl_progress')
        .select('*')
        .order('id', {ascending: false});
      if (error) {
        console.log('error', error);
      } else {
        console.log('tbl_progress: ', data);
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


  const toggleCompleted = async (id, is_complete) => {
    const {data, error} = await supabase
      .from('tbl_progress')
      .update({is_complete: !is_complete})
      .eq('id', id)
      .single();
    if (error) {
      console.log(error);
    } else {
      setTodos(todos.map(todo => (todo.id === id ? data : todo)));
    }
  };
  return (
    <View style={{}}>
    <SafeAreaView style={styles.verticallySpaced}>
    {todos.length > 0 ? (
    <FlatList
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      scrollEnabled={true}
      data={todos}
      keyExtractor={item => `${item.id}`}
      renderItem={({ item: todo }) => {
        if (todo.pelajaran || todo.progres) {
          return (
            <ListItem bottomDivider>
              <ListItem.Content>
                <View style={[styles.dFlex]}>
                  <CheckBox
                    checked={todo.is_complete}
                    // onPress={() => toggleCompleted(todo.id, todo.is_complete)}
                  />
                  <View style={{ flexDirection: 'row', justifyContent: 'center', alignContent: 'center', alignItems: 'center' }}>
                    <Text p style={[styles.mtAuto1]}>
                      {todo.pelajaran}
                    </Text>
                  </View>
                </View>
                <View style={{ justifyContent: 'space-between' }}>
                    <Text p style={[styles.mtAuto]}>
                      {todo.progres}
                    </Text>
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
</SafeAreaView>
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
    marginTop: 'auto'
  },
  mt20: {
    marginTop: 20,
    padding: 10,
    borderRadius: 20,
    backgroundColor: '#FFFFFF'
  },
  mtAuto: {
    textAlign: 'center',
    paddingLeft: 67,
    marginRight: '10%'
  },
  mtAuto1: {
    flexDirection: 'row',
    textAlign: 'center',
    paddingLeft: 0,
    fontWeight: 'bold',
    fontSize: 18,
  },
  dFlex: {
    flexDirection: 'row',
  },
  centered: {
    marginTop: 270
  }
});