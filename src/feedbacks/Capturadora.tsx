import React from 'react'
import {View} from "react-native";
import { ErrorBoundaryProps } from "expo-router";
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircleIcon } from 'lucide-react-native';

export const FeedBackDeError = ({error, retry}: ErrorBoundaryProps) => {
  return (
    <View className="flex-1 justify-center p-4">
     <Alert variant="destructive" icon={AlertCircleIcon}>
        <AlertTitle>Jaaaaaaa Petero</AlertTitle>
        <AlertDescription>{error.message}</AlertDescription>
     </Alert>
    </View>
  )
}

export default FeedBackDeError
