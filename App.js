import React from 'react';
import { StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import Login from './src/screens/Login'; // ログイン画面
import List from './src/screens/List'; // 一覧画面
import Detail from './src/screens/Detail'; // 詳細画面
import Edit from './src/screens/Edit'; // 編集画面

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name='Login' component={Login} options={{ headerShown: false }} />
        <Stack.Screen
          name='List'
          component={List}
          options={{
            title: '記録一覧',
            headerBackVisible: false,
            gestureEnabled: false,
          }}
        />
        <Stack.Screen
          name='Detail'
          component={Detail}
          options={{
            title: '記録詳細',
            headerBackVisible: false,
            gestureEnabled: false,
          }}
        />
        <Stack.Screen
          name='Edit'
          component={Edit}
          options={({ route }) => ({
            title: route?.params?.isNew ? '新規登録' : '記録編集',
            headerBackVisible: false,
            gestureEnabled: false,
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
