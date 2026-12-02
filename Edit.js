import React,{useState} from 'react';
import { Alert, View, Button, Text, TextInput } from 'react-native';
import { datasource } from './Data.js';
import AsyncStorage from "@react-native-async-storage/async-storage";

const Edit = ({navigation, route}) => {
  const[letter,setLetter] = useState(route.params.key);


    const setData = async (value) => {
        await AsyncStorage.setItem("data", value);
        navigation.navigate("Home")
    }


  return (
    <View style={{marginTop : 40}} >
      <Text>Letter:</Text>
      <TextInput value={letter} maxLength={1} style={{borderWidth:1}} onChangeText={(text)=>setLetter(text)}/>
      <View style={{flexDirection:"row"}}>
        <View style={{margin:10,flex:1}}>
        <Button title='Save'
          onPress={()=>{
              const datasource = JSON.parse(route.params.datastring)
            let indexnum = 1
            if(route.params.type=="Vowels") {
              indexnum = 0;
            }
            datasource[indexnum].data[route.params.index].key=letter;
            let datastring = JSON.stringify(datasource);
            setData(datastring);
          }
        }
        />
        </View>
        <View style={{margin:10,flex:1}}>
        <Button title='Delete'
          onPress={()=>{
            let indexnum = 1
            if(route.params.type=="Vowels") {
              indexnum = 0;
            }
            Alert.alert("Are you sure?",'', 
              [{text:'Yes', onPress:()=>{
                  const datasource = JSON.parse(route.params.datastring)
                datasource[indexnum].data.splice(route.params.index,1);

                      let datastring = JSON.stringify(datasource);
                      setData(datastring);


              }},
              {text:'No'}])
          }
        }
        />
        </View>
      </View>
    </View>
  );
};

export default Edit;