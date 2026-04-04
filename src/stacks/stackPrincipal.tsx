import React from 'react'
import {Stack} from "expo-router";
import { PortalHost } from '@rn-primitives/portal';


const StackPrincipal = () => {
  return (
    <>
        <Stack screenOptions={{headerShown: false}} />
        <PortalHost />
    </>
  )
}

export default StackPrincipal;