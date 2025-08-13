import { router } from 'expo-router';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

export default function welcome3() {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.skip} onPress={() => router.push('../onboarding/login')}>
        <Text style={styles.skipText}>SKIP</Text>
      </TouchableOpacity>

   
      <Image
        source={require('../../assets/images/welcome3.jpg')}
        style={styles.image}
      />

      <Text style={styles.title}>Organize your tasks </Text>
      <Text style={styles.subtitle}>
       You can organize your tasks in Uptodo and prioritize them effectively.
      </Text>

      <View style={styles.bottom}>
        <View style={styles.dots}>
          
                      <TouchableOpacity style={styles.next} onPress={() => router.push('../onboarding/welcome2')}>
                     <Text style={styles.backText}>BACK</Text>
                   </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.next} onPress={() => router.push('/(auth)/login')}>
          <Text style={styles.nextText}>NEXT</Text>
        </TouchableOpacity>
    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: 
  { flex: 1, backgroundColor: 'black', alignItems: 'center', padding: 20,alignContent:'space-between' },
  skip: 
  { position: 'absolute', top: 40, right: 20 },
  skipText: 
  { color: '#999' },
  image: 
  { width: 250, height: 250, marginTop: 80, resizeMode: 'contain' },
  title: 
  { fontSize: 28, color: 'white', fontWeight: 'bold', marginTop: 100 },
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
  { backgroundColor: '#8875ff', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 8 ,marginBottom:10,},
  nextText: 
  { color: 'white', fontWeight: 'bold' },
 
});