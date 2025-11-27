import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Image,
  Alert,
} from 'react-native';
import { Checkbox } from 'react-native-paper';
import Ionicons from '@expo/vector-icons/Ionicons';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import Modal from 'react-native-modal';

export default function Detail({ navigation }) {
  //表示フラグ
  const [isVisible, setIsVisible] = useState(false);

  // ヘッダーの設定
  useEffect(() => {
    navigation?.setOptions({
      headerRight: () => {
        return (
          <View style={{ flexDirection: 'row', gap: 15 }}>
            <TouchableOpacity onPress={back}>
              <Ionicons name='arrow-back-circle-outline' size={24} color='black' />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setIsVisible(true)}>
              <SimpleLineIcons name='menu' size={24} color='black' />
            </TouchableOpacity>
          </View>
        );
      },
    });
  }, [navigation]);

  //backボタン押下時
  const back = () => {
    console.log('backボタンが押されました。');
    navigation.navigate('List');
  };

  //編集ボタン押下時
  const editMemo = () => {
    console.log('編集ボタンが押されました。');
    navigation.navigate('Edit', { isNew: false });
  };

  //削除ボタン押下時
  const deleteMemo = () => {
    Alert.alert(
      '確認', // タイトル
      'DELETEしますか？', // メッセージ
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
            navigation.navigate('List');
          },
        },
      ],
      { cancelable: false }, // Androidでバックキーを無効化
    );
  };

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

  const { width: SCREEN_W } = Dimensions.get('window');

  const photos = [
    {
      id: 'header',
      type: 'headerCell',
      title: 'memoTitle',
      date: '2025-10-26',
      tags: ['ツーリング', '整備', '日常記録', '写真多め', '長いタグのサンプル', '短', '趣味'],
      from: 'Tokyo',
      to: 'Yokohama',
      run: 120,
      fuel: 8.5,
      highway: true,
    },
    { id: '1', uri: require('../../assets/icon.png'), text: 'Example1' },
    { id: '2', uri: require('../../assets/icon.png'), text: 'Example2' },
    { id: '3', uri: require('../../assets/icon.png'), text: 'Example3' },
    { id: '4', uri: require('../../assets/icon.png'), text: 'Example4' },
    { id: '5', uri: require('../../assets/icon.png'), text: 'Example3' },
    { id: '6', uri: require('../../assets/icon.png'), text: 'Example4' },
  ];

  const NUM_COLUMNS = 2;
  const ITEM_W = Math.floor(SCREEN_W * 0.44); // 列幅（マージン含む）
  const ITEM_H = 200;

  // シード付きで決定的なランダムを返す（再レンダリングで値が変わらない）
  const seededRandom = (seed) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  };

  //Header詳細拡大用
  const [headerModalVisible, setHeaderModalVisible] = useState(false);
  const [headerData, setHeaderData] = useState(null);

  //Cell写真拡大用
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  // ランダムなリスト表示用スタイル生成関数
  const renderItem = ({ item, index }) => {
    const jitterX = Math.floor(seededRandom(index + 1) * 20) - 10; // -10..+9
    const jitterY = Math.floor(seededRandom(index + 11) * 16) - 8; // -8..+7
    const rotate = (seededRandom(index + 21) * 24 - 12).toFixed(2); // -12deg..+12deg

    // テープ角度（中央と角用で別角度を生成）
    const tapeRotate = `${(seededRandom(index + 31) * 10 - 5).toFixed(2)}deg`;

    /* ヘッダーセル */
    if (item.type === 'headerCell') {
      return (
        <View style={[styles.itemContainer, { width: '50%' }]}>
          <TouchableOpacity
            activeOpacity={0.95}
            style={[styles.headerCellWrapper]}
            onPress={() => {
              setHeaderData(item);
              setTimeout(() => setHeaderModalVisible(true), 0);
            }}
          >
            <View style={styles.headerCellInner}>
              <Text style={[styles.headerCellText, { fontSize: 20 }]}>{item.title}</Text>
              <Text style={styles.headerCellText}>{item.date}</Text>
            </View>

            {/* タグ群（折返しで表示するパターン） */}

            <View style={styles.tagsWrap}>
              {item.tags.map((t, i) => (
                <View key={`${item.id}-tag-${i}`} style={styles.tagPill}>
                  <Text style={styles.tagText}>{t}</Text>
                </View>
              ))}
            </View>
          </TouchableOpacity>
        </View>
      );
    }

    //写真セル
    return (
      <View style={styles.itemContainer}>
        <TouchableOpacity
          activeOpacity={0.95}
          style={[
            styles.polaroidWrapper,
            {
              width: ITEM_W,
              height: ITEM_H + 36,
              marginHorizontal: 8,
              marginVertical: 12,
              transform: [
                { translateX: jitterX },
                { translateY: jitterY },
                { rotate: `${rotate}deg` },
              ],
            },
          ]}
          onPress={() => {
            setSelectedImage(item.uri);
            setModalVisible(true);
          }}
        >
          <View style={styles.polaroid}>
            <Image source={item.uri} style={styles.polaroidImage} />
            <Text numberOfLines={1} style={styles.caption}>
              {item.text}
            </Text>
          </View>

          <View
            pointerEvents='none'
            style={[
              styles.tape,
              {
                // translateXは中央揃え：leftは50%にせず width に応じて調整
                left: ITEM_W * 0.5 - (ITEM_W * 0.6) / 2, // wrapper内の相対位置
                width: ITEM_W * 0.6,
                transform: [{ rotate: tapeRotate }],
              },
            ]}
          />
        </TouchableOpacity>
      </View>
    );
  };

  // メインコンポーネント
  return (
    <View style={styles.container}>
      <Modal
        isVisible={isVisible}
        onBackdropPress={() => setIsVisible(false)}
        onBackButtonPress={() => setIsVisible(false)}
        style={styles.menu}
      >
        <View style={styles.menuContent}>
          <TouchableOpacity onPress={() => [setIsVisible(false), /* 編集画面へ */ editMemo()]}>
            <Text style={styles.menuText}>編集</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              (setIsVisible(false) /* 削除処理 */, deleteMemo());
            }}
          >
            <Text style={styles.menuText}>DELETE</Text>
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

      <View style={styles.screen}>
        <ImageBackground
          source={require('../../assets/splash-icon.png')}
          style={styles.bg}
          resizeMode='repeat'
        >
          <FlatList
            data={photos}
            renderItem={renderItem}
            keyExtractor={(it) => it.id}
            numColumns={NUM_COLUMNS}
            columnWrapperStyle={{ justifyContent: 'space-between' }}
            contentContainerStyle={{ paddingBottom: 60, paddingHorizontal: 6 }}
            showsVerticalScrollIndicator
            ListFooterComponent={() => <View style={{ height: 600 }} />} // ← 最後に背景が見える余白を確保
          />

          <Modal
            isVisible={headerModalVisible}
            onBackdropPress={() => setHeaderModalVisible(false)}
          >
            <View style={styles.modalContent}>
              {headerData ? (
                <View style={{ marginTop: 12 }}>
                  <Text>FROM: {headerData.from ?? '---'}</Text>
                  <Text>TO: {headerData.to ?? '---'}</Text>
                  <Text>RUN: {headerData.run ?? '---km'}</Text>
                  <Text>FUEL: {headerData.fuel ?? '---L'}</Text>
                  <Text>【HIGHWAY: {headerData.highway ? 'Yes' : 'No'}】</Text>
                </View>
              ) : (
                <View style={{ marginTop: 12 }}>
                  <Text>データがありません</Text>
                </View>
              )}

              <TouchableOpacity
                onPress={() => setHeaderModalVisible(false)}
                style={{ marginTop: 8 }}
              >
                <Text style={{ color: '#c57b5bff', fontWeight: '700' }}>閉じる</Text>
              </TouchableOpacity>
            </View>
          </Modal>

          <Modal isVisible={modalVisible} onBackdropPress={() => setModalVisible(false)}>
            <View style={styles.modalContent}>
              {selectedImage && <Image source={selectedImage} style={styles.modalImage} />}
              <TouchableOpacity onPress={() => setModalVisible(false)} style={{ marginTop: 8 }}>
                <Text style={{ color: '#c57b5bff', fontWeight: '700' }}>閉じる</Text>
              </TouchableOpacity>
            </View>
          </Modal>
        </ImageBackground>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#c3e0abff',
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
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    width: 160,
    elevation: 6,
  },
  menuText: { fontSize: 18, paddingVertical: 8 },
  inputArea: {
    margin: 20, // 要素の外側の余白
  },
  backButton: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    bottom: 15, // 要素が起点の下からどれだけ離れているかを示します
    right: 70, // 要素が起点の右からどれだけ離れているかを示します
    height: 50,
    width: 50,
  },
  headerCellWrapper: {
    width: '92%', // セル内の横余白をつくる
    paddingVertical: 8,
    alignItems: 'flex-end',
  },
  headerCellInner: {
    width: '100%',

    padding: 12,
    borderRadius: 8,
    //elevation: 4,
    alignItems: 'flex-end', // テキストを右揃えにする
  },

  headerCellText: {
    textAlign: 'right',
    alignSelf: 'stretch', // 横幅いっぱいにして right が効くようにする
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
  /* タグ群（折返し） */
  tagsWrap: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end', // 右揃えにして行ごとに右端に寄せる
    gap: 6, // RN 0.70未満ではサポート無いので下のマージンで代替
  },

  tagPill: {
    backgroundColor: 'rgba(197,123,91,0.12)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
    marginLeft: 6, // gap の代替
    marginBottom: 6, // 行間の余白
    maxWidth: '70%', // 非常に長いタグの崩れを抑える
  },

  tagText: {
    fontSize: 12,
    color: '#8b5e4b',
  },

  screen: { flex: 1, backgroundColor: '#c3e0abff' },
  bg: { flex: 1 },
  itemContainer: {
    width: '50%',

    alignItems: 'center',
  },
  polaroidWrapper: {
    // wrapperはtransformで動かすのでここには基本スタイルのみ
  },
  polaroid: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderRadius: 6,
    padding: 8,
    paddingBottom: 14,
    alignItems: 'center',
    justifyContent: 'flex-start',
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 8,
    elevation: 4,
  },
  polaroidImage: {
    width: '100%',
    height: 140,
    borderRadius: 4,
    resizeMode: 'cover',
    marginBottom: 8,
  },
  caption: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
    width: '100%',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  modalImage: {
    width: 320,
    height: 320,
    resizeMode: 'contain',
    borderRadius: 8,
  },
  tape: {
    position: 'absolute',
    top: -12, // ポラロイド上端からはみ出す感じ
    height: 28,
    backgroundColor: 'rgba(255,235,180,0.92)', // テープ色（紙テープ風）
    borderRadius: 4,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
    zIndex: 20,
  },
});
