import React, {useState} from 'react';
import {StatusBar, Button, SectionList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import { datasource } from './Data.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import asyncStorage from "@react-native-async-storage/async-storage/src/AsyncStorage";

const styles = StyleSheet.create({
	textStyle: {
    	fontSize: 15,
    	margin: 10,
   		textAlign: 'left',
 	 },
   opacityStyle: {
      borderWidth: 1,
   },
   headerText: {
    fontSize: 20,
    margin: 10,
    textAlign: 'center',
    fontWeight:'bold',
    fontFamily:'impact'
  },
});

const Home = ({navigation}) => {
    const [data, setData] = useState([])

    const getData = async() => {
        const existingData = await asyncStorage.getItem("data")

        if (existingData !== null) {

            let parsedData = JSON.parse(existingData)
            setData(parsedData)
        }else {
            setData(datasource)
        }
    }

    getData()




  const renderItem = ({item, index, section}) => {
    return (
    <TouchableOpacity style={styles.opacityStyle}
    onPress={()=>
      {
        navigation.navigate("Edit",{index:index, type:section.title, key:item.key,datastring : JSON.stringify(data)})
      }
    }
    >
    <Text style={styles.textStyle}>{item.key}</Text>
    </TouchableOpacity>
    );
  };

   return (
    <View style={{marginTop : 40}}>
      <StatusBar/>
	  <Button title='Add Letter' onPress={()=>{
          let datastring = JSON.stringify(data)
          navigation.navigate("Add",{datastring : datastring})
      }}/>
      <SectionList sections={data} renderItem={renderItem}
      renderSectionHeader={({section:{title,bgcolor}})=>(
      <Text style={[styles.headerText,{backgroundColor:bgcolor}]}>
        {title}
      </Text>
      )}/>
    </View>
  );
};

export default Home;