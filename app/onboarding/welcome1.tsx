import { router } from 'expo-router';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

export default function welcome1() {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.skip} onPress={() => router.push('../onboarding/welcome2')}>
        <Text style={styles.skipText}>SKIP</Text>
      </TouchableOpacity>

   
      <Image
        source={require('../../assets/images/welcom2.png')}
        style={styles.image}
      />

      <Text style={styles.title}>Manage your tasks</Text>
      <Text style={styles.subtitle}>
        You can easily manage all of your daily tasks in Uptodo for free
      </Text>

      <View style={styles.bottom}>
        <View style={styles.dots}>
          
                      <TouchableOpacity style={styles.next} onPress={() => router.push('../onboarding/index')}>
                     <Text style={styles.backText}>BACK</Text>
                   </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.next} onPress={() => router.push('../onboarding/welcome2')}>
          <Text style={styles.nextText}>NEXT</Text>
        </TouchableOpacity>
    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: 
  { flex: 1, backgroundColor: 'black', alignItems: 'center', padding: 20, alignContent: "space-between" },
  skip: 
  { position: 'absolute', top: 40, right: 20 },
  skipText: 
  { color: '#999' },
  image: 
  { width: 350, height: 350, marginTop: 80, marginBottom:50, resizeMode: 'contain' },
  title: 
  { fontSize: 32, color: 'white', fontWeight: 'bold', marginTop: 100 },
  subtitle:
   { color: '#999', textAlign: 'center', marginTop: 20, fontSize: 18, paddingHorizontal: 10 },
  bottom: 
  { position: 'absolute', bottom: 40, flexDirection: 'row', width: '100%', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20 },
  dots: 
  { flexDirection: 'row' },
  activeBack:
   { backgroundColor: '#8875ff', width: 20 },
    backText: 
  { color: 'white', fontWeight: 'bold' },
  next: 
  { backgroundColor: '#8875ff', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 8 ,marginBottom:20,},
  nextText: 
  { color: 'white', fontWeight: 'bold' },
 
});