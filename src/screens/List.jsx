import React, { useState, useEffect } from 'react';

import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  SectionList,
  Alert,
  Dimensions,
} from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';

import { db } from '../../firebase';
import { collection, query, onSnapshot, orderBy, deleteDoc, doc } from 'firebase/firestore';

import Ionicons from '@expo/vector-icons/Ionicons';
import Modal from 'react-native-modal';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Fontisto from '@expo/vector-icons/Fontisto';

//コンポーネント本体
export default function List({ navigation, route }) {
  // パラメータの取得
  const userId = route.params.userId;

  //リスト詳細
  const [MEMO, setMEMO] = useState([]); // Firestoreから取得した全件
  const [keyword, setKeyword] = useState(''); // 表示用（検索結果 or 全件）
  const [filtered, setFiltered] = useState(MEMO); // 検索結果を保持

  const screenWidth = Dimensions.get('window').width;
  const screenHight = Dimensions.get('window').height;

  //カレンダー用データ変換
  const markedDates = filtered.reduce((acc, event) => {
    acc[event.date] = {
      marked: true,
      dotColor: 'blue',
      customStyles: {
        container: { backgroundColor: '#e0f7fa' },
        text: { color: '#00796b', fontWeight: 'bold' },
      },
    };
    return acc;
  }, {});

  //2桁表示関数
  const pad = (n) => String(n).padStart(2, '0');

  //合計値計算
  const totalDays = filtered.length;
  const totalRun = filtered.reduce((sum, memo) => sum + Number(memo.run), 0);
  const totalFuel = filtered.reduce((sum, memo) => sum + Number(memo.fuel), 0);
  const avgFuelEfficiency = totalFuel > 0 ? (totalRun / totalFuel).toFixed(2) : 0;

  //年ごとにグループ化する関数
  const groupByYear = (items) => {
    const grouped = items.reduce((acc, item) => {
      if (!acc[item.year]) {
        acc[item.year] = [];
      }
      acc[item.year].push(item);
      return acc;
    }, {});
    // SectionList用の配列に変換
    return Object.keys(grouped)
      .sort((a, b) => (sortOrder === 'asc' ? a - b : b - a))
      .map((year) => ({
        title: year,
        data: grouped[year].sort((a, b) =>
          sortOrder === 'asc'
            ? new Date(a.year, a.month, a.day) - new Date(b.year, b.month, b.day)
            : new Date(b.year, b.month, b.day) - new Date(a.year, a.month, a.day),
        ),
      }));
  };

  //ソート順
  const [sortOrder, setSortOrder] = useState('asc');

  //ソート順切替ボタン押下時
  const toggleSort = () => {
    console.log('ソート順切替ボタンが押されました。' + sortOrder);
    setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
  };

  // ヘッダーの設定
  useEffect(() => {
    navigation?.setOptions({
      headerRight: () => {
        return (
          <View style={{ flexDirection: 'row', gap: 15 }}>
            <TouchableOpacity onPress={toggleSort}>
              <MaterialCommunityIcons
                name={
                  sortOrder === 'asc'
                    ? 'sort-clock-ascending-outline'
                    : 'sort-clock-descending-outline'
                }
                size={24}
                color='black'
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setIsVisible(true)}>
              <SimpleLineIcons name='menu' size={24} color='black' />
            </TouchableOpacity>
          </View>
        );
      },
    });
  }, [sortOrder, navigation]);

  // メモリストの取得
  useEffect(() => {
    // Firestoreのメモコレクションを参照
    const memosCollectionRef = collection(db, 'users', userId, 'memos');
    // データを日付で並び替えてクエリを作成
    const memosQuery = query(memosCollectionRef, orderBy('date', 'desc'));

    // Firestoreのリアルタイム更新を利用してデータを取得
    const unsubscribe = onSnapshot(memosQuery, (querySnapshot) => {
      // 取得したドキュメントを配列に変換
      const docs = querySnapshot.docs.map((doc) => ({
        ...doc.data(),
        docId: doc.id,
      }));
      // 状態管理でメモリストを更新
      setMEMO(docs);
      setFiltered(docs); // 初期表示は全件
    });

    // クリーンアップで購読を解除
    return unsubscribe;
  }, [userId]);

  //リストのレンダリング
  const renderItem = ({ item }) => {
    return (
      <View>
        <TouchableOpacity
          style={styles.item}
          onPress={() => {
            memoDetail(item);
          }}
        >
          <View style={{ flexDirection: 'row' }}>
            <Text style={styles.day}>
              {pad(item.month)}/{pad(item.day)}
            </Text>
            <Text style={styles.memoTitle}>{item.title}</Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  //表示フラグ
  const [isVisible, setIsVisible] = useState(false);
  const [isListView, setIsListView] = useState(true);

  //searchボタン押下時
  const search = () => {
    console.log('searchボタンが押されました。');
    const result = MEMO.filter((e) => e.title.toLowerCase().includes(keyword.toLowerCase()));
    setFiltered(result);
  };

  //新規作成ボタン押下時
  const newMemo = () => {
    navigation.navigate('Edit', { userId: 'test@mail.com' });
  };
  //  { isNew: true },

  //logoutボタン押下時
  const logout = () => {
    Alert.alert(
      '確認', // タイトル
      'ログアウトしますか？', // メッセージ
      [
        {
          text: 'キャンセル',
          onPress: () => {
            console.log('キャンセルされました');
          },
          style: 'cancel',
        },
        {
          text: 'OK',
          onPress: () => {
            console.log('OKが押されました');
            navigation.navigate('Login');
          },
        },
      ],
      { cancelable: false }, // Androidでバックキーを無効化
    );
  };

  //memoDetailボタン押下時
  const memoDetail = (selected) => {
    try {
      console.log('navigation ready?', navigation && typeof navigation.navigate === 'function');
      // ガード: ナビゲータが未準備ならスキップしてログを残す
      if (!navigation || !navigation.isFocused) {
        // navigation.isFocused がないランタイムもあるので次のチェックも行う
        if (!navigation || typeof navigation.navigate !== 'function') {
          console.warn('navigation not available - skip navigate');
          return;
        }
      }
      // 明示的に params を渡す（Detail 側で安全に受け取れるようにするため）
      navigation.navigate('Detail', { userId: userId, memo: selected });
    } catch (err) {
      console.error('navigate threw', err);
    }
  };

  return (
    <ImageBackground
      source={require('../../assets/dot-ribbon.png')} // 背景画像
      style={styles.background}
      imageStyle={styles.image} // 画像自体のスタイル（オプション）
    >
      <View>
        <Modal
          isVisible={isVisible}
          onBackdropPress={() => setIsVisible(false)}
          onBackButtonPress={() => setIsVisible(false)}
          style={styles.menu}
        >
          <View style={styles.menuContent}>
            <View style={styles.searchArea}>
              <TextInput
                style={styles.textInput}
                placeholder='search'
                value={keyword}
                onChangeText={setKeyword}
              />
              <Ionicons
                style={styles.searchButton}
                onPress={search}
                name='search-sharp'
                size={24}
                color='#bbb'
              />
            </View>

            <TouchableOpacity
              style={styles.menuText}
              onPress={() => [
                setIsListView(isListView === true ? false : true),
                setIsVisible(false),
              ]}
            >
              <Fontisto name={isListView === true ? 'date' : 'list-2'} size={40} color='black' />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => [setIsVisible(false), /* 新規作成画面へ */ newMemo()]}>
              <Text style={styles.menuText}>新規作成</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                (setIsVisible(false) /* ログアウト処理 */, logout());
              }}
            >
              <Text style={styles.menuText}>ログアウト</Text>
            </TouchableOpacity>
          </View>
        </Modal>
      </View>
      {isListView === true ? (
        <SectionList
          style={styles.memoListArea}
          sections={groupByYear(filtered, sortOrder)}
          renderItem={renderItem}
          keyExtractor={(item) => `${item.year}-${item.day}-${item.id}`}
          renderSectionHeader={({ section: { title } }) => (
            <Text style={{ fontSize: 24, fontWeight: 'bold', padding: 10 }}>{title}年</Text>
          )}
        />
      ) : (
        <Calendar
          firstDay={0} // 0: 日曜始まり, 1: 月曜始まり
          current={new Date().toISOString().split('T')[0]}
          markedDates={markedDates}
          showSixWeeks={true}
          monthFormat='yyyy年 M月'
          markingType='custom'
          horizontal={true}
          dayComponent={({ date, state }) => {
            // filteredに該当日があるか確認
            const hasMemo = filtered.some(
              (e) => `${e.year}-${pad(e.month)}-${pad(e.day)}` === date.dateString,
            );

            return (
              <TouchableOpacity
                onPress={() => {
                  const selectedEvents = filtered.filter(
                    (e) => `${e.year}-${pad(e.month)}-${pad(e.day)}` === date.dateString,
                  );
                  if (selectedEvents.length > 0) {
                    Alert.alert('記録', selectedEvents.map((e) => e.title).join('\n'), [
                      {
                        text: '閉じる',
                        style: 'cancel',
                      },
                      {
                        text: '詳細へ',
                        onPress: () => {
                          // ここで詳細画面へ遷移
                          navigation.navigate('Detail', {
                            userId: userId,
                            memo: selectedEvents[0],
                          });
                        },
                      },
                    ]);
                  } else {
                    Alert.alert('記録なし', 'この日に記録はありません。');
                  }
                }}
                style={{
                  // borderRadius: 20,
                  width: 'auto', // セルの幅に合わせる
                  height: 70, // セルの高さに合わせる
                  padding: 6,
                  backgroundColor: hasMemo ? 'lightblue' : 'transparent',
                }}
              >
                <Text
                  style={{
                    color:
                      state === 'disabled' ? '#ccc' : state === 'today' ? 'blue' : 'transparent',
                    fontWeight: hasMemo ? 'bold' : 'normal',
                  }}
                >
                  {date.day}
                </Text>
              </TouchableOpacity>
            );
          }}
          style={{ height: screenHight * 0.6, width: screenWidth * 0.95 }}
          theme={{
            'stylesheet.calendar.main': {
              monthView: {
                flex: 1,
                height: '100%',
                justifyContent: 'space-around',
              },
              week: {
                flex: 1,
                marginVertical: 0,
                flexDirection: 'row',
                justifyContent: 'space-around',
              },
              dayContainer: {
                borderColor: '#f5f5f5',
                borderWidth: 1,
                flex: 1,
              },
            },
          }}
        />
      )}
      <LinearGradient
        colors={['rgba(255,255,255,0)', 'rgba(255,248,240,1)']} // 上は透明、下は白
        style={{
          height: 80,
          position: 'absolute',
          bottom: 230, // フッターの高さに合わせて調整
          left: 0,
          right: 0,
        }}
        pointerEvents='none' // タッチを透過させる
      />
      <View style={styles.totalArea}>
        <Text style={styles.title}>TOTAL</Text>
        <View style={styles.totalDetail}>
          <Text>・Days:</Text>
          <Text style={styles.valueText}>{totalDays}</Text>
          <Text style={styles.unitText}>日</Text>
        </View>
        <View style={styles.totalDetail}>
          <Text>・Run:</Text>
          <Text style={styles.valueText}>{totalRun}</Text>
          <Text style={styles.unitText}>km</Text>
        </View>
        <View style={styles.totalDetail}>
          <Text>・Fuel:</Text>
          <Text style={styles.valueText}>{totalFuel}</Text>
          <Text style={styles.unitText}>L</Text>
        </View>
        <View style={styles.totalDetail}>
          <Text>・燃費:</Text>
          <Text style={styles.valueText}>{avgFuelEfficiency}</Text>
          <Text style={styles.unitText}>km/L</Text>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    opacity: 0.7,
  },
  container: {
    flex: 1,
    backgroundColor: '#f3f1dee8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerArea: {
    flexShrink: 1,
    flexWrap: 'wrap',
    maxWidth: '100%',
    overflow: 'hidden',

    paddingTop: 50,
    padding: 10,
    width: '100%',
    backgroundColor: '#d3c893ff',
    flexDirection: 'row',
  },
  inputArea: {
    margin: 20, // 要素の外側の余白
  },
  searchArea: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    backgroundColor: '#eee',
    borderRadius: 50, // 要素の境界の外側の角を丸める。
  },
  searchButton: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    width: 50,
  },
  sortButton: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    bottom: 15, // 要素が起点の下からどれだけ離れているかを示します
    right: 70, // 要素が起点の右からどれだけ離れているかを示します
    height: 50,
    width: 50,
  },
  menuButton: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    bottom: 15, // 要素が起点の下からどれだけ離れているかを示します
    right: 20, // 要素が起点の右からどれだけ離れているかを示します
    height: 50,
    width: 50,
  },
  menu: { justifyContent: 'flex-start', alignItems: 'flex-end', margin: 0 },
  menuContent: {
    marginTop: 56,
    marginRight: 12,
    backgroundColor: '#e3fbffbd',
    borderRadius: 8,
    padding: 12,
    width: 160,
    elevation: 6,
  },
  menuText: { fontSize: 18, paddingVertical: 8 },
  memoListArea: { flex: 1, width: '100%' },
  item: {
    margin: 10,
    padding: 0,
    backgroundColor: '#ffffffff',
    display: 'flex',
    flexDirection: 'row',
    borderRadius: 6,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 10,
  },
  day: {
    margin: 0,
    padding: 10,
    backgroundColor: '#ffffffff',
    fontSize: 18,
    marginRight: 10,
    borderRadius: 6,
  },
  memoTitle: { margin: 0, padding: 10, fontSize: 18 },
  totalArea: {
    borderWidth: 2,
    borderColor: '#000',
    borderRadius: 12,
    padding: 16,
    margin: 10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 10,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
    textAlign: 'center',
  },
  totalDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginVertical: 4,
    borderBottomWidth: 1,
    borderStyle: 'dotted', // ドット線
    borderColor: '#000',
    paddingBottom: 4,
  },
  valueText: {
    fontWeight: 'bold',
    color: '#000',
  },
  unitText: {
    color: '#555',
    marginLeft: 4,
  },
  textInput: {
    margin: 7,
    paddingHorizontal: 10, // 要素の内側の余白（左右）
    height: 43, // 高さ
    width: 100, // 幅
    borderRadius: 6, // 要素の境界の外側の角を丸める
    backgroundColor: '#eee',
    fontSize: 18, // 文字の大きさ
  },
});
