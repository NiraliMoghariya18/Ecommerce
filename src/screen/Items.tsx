import React, { Component, useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Image,
  FlatList,
  Pressable,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { rf } from '../utils/ResponsiveFont';
import { rh, rw } from '../utils/ResponsiveScreen';
import { SafeAreaView } from 'react-native-safe-area-context';
import { images } from '../utils/Image';
import jsonData from '../utils/jsonData.json';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../utils/types';
import { StackNavigationProp } from '@react-navigation/stack';

interface ratingNumber {
  id: number;
  value: number;
}

interface stockFilter {
  id: number;
  value: number;
  label: string;
}
export interface data {
  category?: string;
  description?: string;
  discountPercentage?: number;
  id?: number;
  images?: string[];
  price?: number;
  star?: number;
  stock?: number;
  title?: string;
}

interface category {
  category: string;
}

type OptionalCategory = category | undefined;

const Items = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [category, setCategory] = useState<string>('viewAll');
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [searchText, setSearchText] = useState('');
  const [appliedRating, setAppliedRating] = useState(null);
  const [appliedStock, setAppliedStock] = useState(null);
  const [tempRating, setTempRating] = useState(null);
  const [tempStock, setTempStock] = useState(null);

  const uniqueData = Array.from(new Set(jsonData.map(a => a.category))).map(
    category => {
      return jsonData.find(a => a.category === category);
    },
  );
  const filteredData = uniqueData.filter(Boolean) as category[];

  const ratingNumber: ratingNumber[] = [
    {
      id: 1,
      value: 1,
    },
    {
      id: 2,
      value: 2,
    },
    {
      id: 3,
      value: 3,
    },
    {
      id: 4,
      value: 4,
    },
    {
      id: 5,
      value: 5,
    },
  ];
  const stockFilter: stockFilter[] = [
    {
      id: 1,
      value: 1,
      label: 'out of stock',
    },
    {
      id: 2,
      value: 2,
      label: '0 - 49',
    },
    {
      id: 3,
      value: 3,
      label: '50 - 99',
    },
    {
      id: 4,
      value: 4,
      label: '100 more',
    },
  ];

  const onApplyFilter = () => {
    setAppliedRating(tempRating);
    setAppliedStock(tempStock);
    setModalVisible(false);
  };

  const displayData = useMemo(() => {
    return jsonData.filter(item => {
      const matchesCategory =
        category === '' || category === 'viewAll' || item.category === category;
      const matchesSearch = item.title
        .toLowerCase()
        .includes(searchText.toLowerCase());

      const matchesRating =
        appliedRating === null || Math.round(item.star) === appliedRating;

      let matchesStock = true;
      if (appliedStock !== null) {
        if (appliedStock === 'out of stock') matchesStock = item.stock <= 0;
        else if (appliedStock === '0 - 49')
          matchesStock = item.stock > 0 && item.stock <= 49;
        else if (appliedStock === '50 - 99')
          matchesStock = item.stock >= 50 && item.stock <= 99;
        else if (appliedStock === '100 more') matchesStock = item.stock >= 100;
      }

      return matchesCategory && matchesSearch && matchesRating && matchesStock;
    });
  }, [searchText, category, appliedRating, appliedStock]);

  const handlePressRating = (value: any) => {
    setTempRating(prev => (prev === value ? null : value));
  };

  const handlePressStock = (value: any) => {
    setTempStock(prev => (prev === value ? null : value));
  };

  const apply = () => {
    setTempRating(appliedRating);
    setTempStock(appliedStock);
    setModalVisible(true);
  };

  return (
    <SafeAreaView edges={['top']} style={[styles.container]}>
      <View style={styles.heading}>
        <Text style={styles.headingText}>Welcome 👋</Text>
        <Text style={styles.subheading}>
          Let’s order and enjoy your order now.
        </Text>
      </View>
      <View style={styles.inputView}>
        <Image
          style={styles.search}
          source={images.search}
          resizeMode="contain"
        />
        <TextInput
          placeholder="Type something..."
          style={styles.input}
          value={searchText}
          onChangeText={setSearchText}
          placeholderTextColor={'#000000A6'}
        />
        <TouchableOpacity onPress={apply}>
          <Image
            style={styles.vector}
            source={images.vector}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
      <View style={styles.ratingView}>
        {appliedRating && (
          <>
            <View style={styles.rating}>
              <TouchableOpacity onPress={() => setAppliedRating(null)}>
                <Image
                  source={images.cross}
                  style={[styles.crossImage]}
                  resizeMode="contain"
                />
              </TouchableOpacity>

              <Text style={styles.ratingText}>{appliedRating}</Text>
              <Image
                source={images.star}
                style={[styles.starImage]}
                resizeMode="contain"
              />
            </View>
          </>
        )}

        {appliedStock && (
          <>
            <View style={styles.stockView}>
              <TouchableOpacity onPress={() => setAppliedStock(null)}>
                <Image
                  source={images.cross}
                  style={[styles.crossImage]}
                  resizeMode="contain"
                />
              </TouchableOpacity>

              <Text style={styles.stockText}>{appliedStock}</Text>
            </View>
          </>
        )}
      </View>
      <View style={styles.uniqueFlatListView}>
        <FlatList
          data={filteredData}
          renderItem={({ item }: { item: category }) => (
            <TouchableOpacity
              onPress={() => setCategory(item.category)}
              style={[
                styles.uniqueDataFlatList,
                {
                  backgroundColor:
                    item.category === category ? '#00623B' : '#F7F8FA',
                  borderWidth: item.category === category ? 1 : 0,
                },
              ]}
            >
              <Text
                style={{
                  fontSize: rf(16),
                  color: item.category === category ? '#FFFFFF' : '#000000',
                }}
              >
                {item.category}
              </Text>
            </TouchableOpacity>
          )}
          horizontal
          showsHorizontalScrollIndicator={false}
          ListHeaderComponent={() => {
            return (
              <TouchableOpacity
                onPress={() => setCategory('viewAll')}
                style={[
                  styles.viewAllButton,
                  {
                    backgroundColor:
                      category === 'viewAll' ? '#00623B' : '#F7F8FA',
                    borderWidth: category === 'viewAll' ? 1 : 0,
                  },
                ]}
              >
                <Text
                  style={{
                    fontSize: rf(16),
                    color: category === 'viewAll' ? '#FFFFFF' : '#000000',
                  }}
                >
                  View All
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>

      <FlatList
        style={styles.displayDataFlatList}
        data={displayData}
        renderItem={({ item, index }) => {
          return (
            <Pressable
              style={[styles.card, index % 2 === 0 && styles.evenItem]}
              onPress={() =>
                navigation.navigate('ItemsDetails', { items: item })
              }
            >
              <Image
                source={{ uri: item?.images?.[0] }}
                style={styles.cardImage}
                resizeMode="cover"
              />
              <View style={styles.cardView}>
                <Text
                  style={styles.cardTitle}
                  numberOfLines={1}
                  ellipsizeMode="tail"
                >
                  {item.title}
                </Text>
                <Text style={styles.cardViewText}>
                  ${item.discountPercentage}
                </Text>
              </View>
            </Pressable>
          );
        }}
        numColumns={2}
        showsVerticalScrollIndicator={false}
      />

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(!modalVisible)}
      >
        <Pressable
          style={[styles.centeredView]}
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalView}>
            <Text style={styles.modalHeader}>Filter by</Text>
            <Text style={styles.modalRatingText}>rating</Text>

            <View style={styles.ratingNumberView}>
              {ratingNumber.map(items => {
                return (
                  <TouchableOpacity
                    onPress={() => handlePressRating(items.value)}
                    style={[
                      styles.modalRating,
                      {
                        backgroundColor:
                          tempRating === items.value ? '#00623B' : '#FFFFFF',
                        borderWidth: items.value === tempRating ? 0 : 1,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.modalRatingValue,
                        {
                          color: tempRating === items.value ? '#FFF' : '#000',
                        },
                      ]}
                    >
                      {items.value}
                    </Text>
                    <Image
                      source={images.star}
                      style={[styles.starImage]}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.stockLabelView}>
              <Text style={styles.stockLabelText}>Stock</Text>
            </View>

            <View style={styles.stockFilterView}>
              {stockFilter.map(items => {
                return (
                  <TouchableOpacity
                    onPress={() => handlePressStock(items.label)}
                    style={[
                      styles.modalStock,
                      {
                        backgroundColor:
                          tempStock === items.label ? '#00623B' : '#FFFFFF',

                        borderWidth: items.label === tempStock ? 0 : 1,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.modalStockText,
                        {
                          color: tempStock === items.label ? '#FFF' : '#000',
                        },
                      ]}
                    >
                      {items.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <TouchableOpacity style={styles.button} onPress={onApplyFilter}>
              <Text style={styles.textStyle}>Apply</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },
  heading: {
    paddingTop: rh(37),
    paddingLeft: rw(34),
  },
  headingText: {
    fontSize: rf(25),
    fontWeight: 500,
    color: '#000000',
  },
  subheading: {
    fontSize: rf(14),
    marginBottom: rh(34),
    marginTop: rh(20),
  },
  search: {
    width: rw(18),
    height: rw(18),
    marginLeft: rw(23),
    marginRight: rw(21),
  },
  vector: {
    width: rw(18),
    height: rh(18),
    marginRight: rh(17),
  },
  inputView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: rh(14),
    marginHorizontal: rw(34),
    borderRadius: rw(12),
  },
  input: {
    flex: 1,
    marginTop: rh(10),
    paddingRight: rw(10),
    marginBottom: rh(10),
    backgroundColor: '#fff',
    color: '#424242',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: rw(16),
    paddingVertical: rh(10),
    paddingHorizontal: rw(10),
    marginTop: rh(20),
  },
  cardImage: {
    width: rw(150),
    height: rh(160),
    borderRadius: rw(16),
  },
  evenItem: {
    marginRight: rw(22),
  },
  modalHeader: {
    fontSize: rf(25),
    textAlign: 'center',
    fontWeight: 500,
  },

  modalRatingText: {
    fontWeight: 500,
    fontSize: rf(18),
    textAlign: 'left',
    marginTop: rh(46),
    paddingLeft: rw(16),
  },
  centeredView: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: '#00000065',
  },
  modalView: {
    backgroundColor: '#FFFFFF',
    borderRadius: rw(30),
    paddingTop: rh(43),
  },
  button: {
    paddingVertical: rh(20),
    backgroundColor: '#00623B',
    marginTop: rh(25),
  },

  textStyle: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontSize: rf(18),
    fontWeight: 500,
  },

  starImage: {
    width: rw(16),
    height: rh(16),
  },
  crossImage: {
    width: rw(12),
    height: rh(12),
    marginRight: rw(8),
  },
  ratingView: {
    flexDirection: 'row',
    marginHorizontal: rw(34),
    marginTop: rh(21),
  },
  rating: {
    flexDirection: 'row',
    backgroundColor: '#00623B',
    borderRadius: rw(10),
    paddingVertical: rh(9),
    paddingHorizontal: rw(10),
    alignItems: 'center',
    marginRight: rw(8),
    marginBottom: rh(21),
  },
  ratingText: {
    fontSize: rf(15),
    fontWeight: 500,
    color: '#FFFFFF',
    marginRight: rw(8),
  },
  stockView: {
    flexDirection: 'row',
    backgroundColor: '#00623B',
    borderRadius: rw(10),
    paddingVertical: rh(9),
    paddingHorizontal: rw(10),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: rh(21),
  },
  stockText: {
    fontSize: rf(15),
    fontWeight: 500,
    color: '#FFFFFF',
    marginRight: rw(8),
  },
  modalRating: {
    flexDirection: 'row',
    paddingHorizontal: rw(12),
    paddingVertical: rh(6),
    borderRadius: rw(10),
    marginTop: rh(15),
    alignItems: 'center',
  },
  modalRatingValue: {
    fontSize: rf(15),
    fontWeight: 500,
    marginRight: rw(5),
  },
  modalStock: {
    flexDirection: 'row',
    paddingHorizontal: rw(10),
    paddingVertical: rh(6),
    borderWidth: 1,
    borderRadius: rw(10),
    marginTop: rh(15),
  },
  modalStockText: { fontSize: rf(15), fontWeight: 500 },
  uniqueDataFlatList: {
    borderRadius: rw(9),
    paddingHorizontal: rw(17),
    paddingVertical: rh(7),
  },
  uniqueFlatListView: {
    marginBottom: rh(21),
    marginHorizontal: rw(34),
  },
  viewAllButton: {
    borderRadius: rw(9),
    paddingHorizontal: rw(17),
    paddingVertical: rh(7),
  },
  displayDataFlatList: { marginHorizontal: rw(34) },
  cardView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // flex: 1,
    marginTop: rh(5),
  },
  cardViewText: { fontSize: rf(18), color: '#00623B', fontWeight: 600 },
  ratingNumberView: {
    flexDirection: 'row',
    paddingHorizontal: rw(16),
    gap: rw(5),
  },
  stockLabelView: { marginTop: rh(25), paddingLeft: rw(16) },

  stockLabelText: { fontSize: rf(18), fontWeight: 500 },
  stockFilterView: {
    flexDirection: 'row',
    paddingHorizontal: rw(16),
    gap: rw(11),
  },
  cardTitle: { fontSize: rf(12), flex: 1, fontWeight: 500 },
});

export default Items;
