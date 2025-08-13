import React from 'react'
import { StyleSheet, Text, Image, View, TouchableOpacity } from 'react-native'
import { router } from 'expo-router';
const Welcome = () => {
  return (
    <View style={styles.container}>
   
      <Image
        source={require('../assets/images/intro.png')} 
        style={styles.logo}
        resizeMode="contain"
      />
    
      <Text style={styles.title}>UpTodo</Text>

      <TouchableOpacity onPress={() => router.push("../../onboarding/welcome1")}>
        <Text style={styles.btn}>Next</Text>
      </TouchableOpacity>
    </View>
  )
}

export default Welcome

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
    
  },
  logo: {
    width: 400,   
    height: 300,
    marginBottom: 20,
  },
  title: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 28, 
    marginTop: 10,
    textAlign: 'center',
  },
  btn: {
    backgroundColor: '#8875ff',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 30,
    marginBottom: 20,
    fontSize: 18,
  },
})
