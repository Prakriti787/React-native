// import React, { useState } from 'react';
// import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
// import { useRouter } from 'expo-router';
 
// export default function LoginPage() {
//   const router = useRouter();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
 
//   const handleLogin =async ()  => {
//     try{

    
//     if (!email.trim() || !password.trim()) {
//       Alert.alert('Error', 'Please fill in all fields');
//       return;
//     }
 
//     // Simple validation for demo - you can replace with real authentication
//     if (email && password) {
//       const response=await axios.post('http://192.168.40.228:8000/api/login' ,{
//         email,
//         password,
//       }

//       );
//       console.log(response);
//       // router.push('/dashboard');
//     } else {
//       Alert.alert('Error', 'Invalid credentials');
//     }
//   }
//   catch(error){

//   }
 
//   return (
// <ScrollView className="flex-1 bg-gray-50">
// <View className="flex-1 justify-center px-8 py-12">
// <View className="bg-white rounded-2xl p-8 shadow-lg">
// <Text className="text-3xl font-bold text-gray-800 text-center mb-2">
//             Welcome to HRMS
// </Text>
// <Text className="text-gray-600 text-center mb-8">
//             Sign in to your account
// </Text>
// <View className="mb-6">
// <Text className="text-gray-700 font-medium mb-2">Email</Text>
// <TextInput
//               value={email}
//               onChangeText={setEmail}
//               placeholder="Enter your email"
//               keyboardType="email-address"
//               autoCapitalize="none"
//               className="border border-gray-300 rounded-lg px-4 py-3 text-gray-800 bg-gray-50"
//             />
// </View>
// <View className="mb-8">
// <Text className="text-gray-700 font-medium mb-2">Password</Text>
// <TextInput
//               value={password}
//               onChangeText={setPassword}
//               placeholder="Enter your password"
//               secureTextEntry
//               className="border border-gray-300 rounded-lg px-4 py-3 text-gray-800 bg-gray-50"
//             />
// </View>
// <TouchableOpacity
//             onPress={handleLogin}
//             className="bg-blue-600 py-4 rounded-lg shadow-md mb-4"
//             activeOpacity={0.8}
// >
// <Text className="text-white text-lg font-semibold text-center">
//               Login
// </Text>
// </TouchableOpacity>
// <TouchableOpacity
//             onPress={() => router.back()}
//             className="py-2"
//             activeOpacity={0.7}
// >
// <Text className="text-blue-600 text-center">
//               Back to Welcome
// </Text>
// </TouchableOpacity>
// </View>
// </View>
// </ScrollView>
//   );
// }
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import axios from "axios";
 
export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
 
  const handleLogin = async () => {
    try{

    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
 
    // Simple validation for demo - you can replace with real authentication
    if (email && password) {
     const response = await axios.post('http://192.168.254.2:8000/auth/login',{
      email,
      password,
     });
     console.log(response);
     //const token=response.data.token
    // router.push
    } else {
      Alert.alert('Error', 'Invalid credentials');
    }
  }catch(error){

  }
  };
 
  return (
<ScrollView className="flex-1 bg-gray-50">
<View className="flex-1 justify-center px-8 py-12">
<View className="bg-white rounded-2xl p-8 shadow-lg">
<Text className="text-3xl font-bold text-gray-800 text-center mb-2">
            Welcome to Eduva
</Text>
<Text className="text-gray-600 text-center mb-8">
            Sign in to your account
</Text>
<View className="mb-6">
<Text className="text-gray-700 font-medium mb-2">Email</Text>
<TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
              className="border border-gray-300 rounded-lg px-4 py-3 text-gray-800 bg-gray-50"
            />
</View>
<View className="mb-8">
<Text className="text-gray-700 font-medium mb-2">Password</Text>
<TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              secureTextEntry
              className="border border-gray-300 rounded-lg px-4 py-3 text-gray-800 bg-gray-50"
            />
</View>
<TouchableOpacity
            onPress={handleLogin}
            className="bg-blue-600 py-4 rounded-lg shadow-md mb-4"
            activeOpacity={0.8}
>
<Text className="text-white text-lg font-semibold text-center">
              Login
</Text>
</TouchableOpacity>
<TouchableOpacity
            onPress={() => router.back()}
            className="py-2"
            activeOpacity={0.7}
>
<Text className="text-blue-600 text-center">
              Back to Welcome
</Text>
</TouchableOpacity>
</View>
</View>
</ScrollView>
  );
}