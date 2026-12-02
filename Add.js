import React,{useState} from 'react';
import { StatusBar, View, Button, Text, TextInput } from 'react-native';
import {Picker} from '@react-native-picker/picker';
import { datasource } from './Data';
import AsyncStorage from '@react-native-async-storage/async-storage';
import asyncStorage from "@react-native-async-storage/async-storage/src/AsyncStorage";


const Add = ({navigation,route}) => {
  const[letter,setLetter] = useState("");
  const[type,setType] = useState("Vowels");

  const setData = async (value) => {
      await AsyncStorage.setItem("data", value);
      navigation.navigate("Home")
  }

  return (
    <View style={{marginTop : 40}}>
      <StatusBar/>
      <Text>Letter:</Text>
      <TextInput maxLength={1} style={{borderWidth:1}} onChangeText={(text)=>setLetter(text)}/>
      <Picker onValueChange={(value)=>setType(value)}>
 	<Picker.Item label='Vowels' value='Vowels'/>
        <Picker.Item label='Consonants' value='Consonants'/>
      </Picker>
      <Button title='Submit'
      onPress={()=> {


              const datasource = JSON.parse(route.params.datastring)
              let item = {key: letter};
              let indexnum = 1;
              if (type == "Vowels") {
                  indexnum = 0;
              }
              datasource[indexnum].data.push(item);
              let datstr = JSON.stringify(datasource);
              setData(datstr)


      }
      }
      />
    </View>
  );
};

export default Add;