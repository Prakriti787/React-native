import React from 'react';
import { View, Text, TouchableOpacity, ImageBackground } from 'react-native';
import { useRouter } from 'expo-router';
 
export default function WelcomePage() {
  const router = useRouter();
 
  const handleGetStarted = () => {
    router.push('/login');
  };
 
  return (
<ImageBackground
      source={{
        uri: 'https://plus.unsplash.com/premium_photo-1703701579660-8481915a7991?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
      }}
      className="flex-1 justify-center items-center"
      resizeMode="cover"
>
      {/* Dark overlay for better text readability */}
<View className="absolute inset-0 bg-black/50" />
<View className="z-10 items-center px-8">
<Text className="text-white text-4xl font-bold text-center mb-8">
          Welcome to Eduva
</Text>
<Text className="text-white/90 text-lg text-center mb-12 leading-6">
          Library Management System
</Text>
<TouchableOpacity
          onPress={handleGetStarted}
          className="bg-blue-600 px-8 py-4 rounded-lg shadow-lg"
          activeOpacity={0.8}
>
<Text className="text-white text-lg font-semibold">
            Get Started
</Text>
</TouchableOpacity>
</View>
</ImageBackground>
  );
}