import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { StatusBar } from "expo-status-bar";

import { AuthContext } from "../stores/AuthContext";
import { MomentsContext } from "../stores/MomentsContext";
import { UploadQueueContext } from "../stores/UploadQueueContext";
import { ViewerContext } from "../stores/ViewerContext";

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function RootLayoutNav() {
  return (
    <>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="welcome" />
        <Stack.Screen name="signin" />
        <Stack.Screen name="signup" />
        <Stack.Screen name="permissions" />
        <Stack.Screen name="home" />
        <Stack.Screen name="messages" />
        <Stack.Screen name="profile" />
        <Stack.Screen name="modal" options={{ presentation: "modal" }} />
        <Stack.Screen 
          name="viewer" 
          options={{ 
            presentation: "fullScreenModal",
            animation: "fade"
          }} 
        />
        <Stack.Screen 
          name="queue" 
          options={{ 
            presentation: "modal",
            animation: "slide_from_bottom"
          }} 
        />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <AuthContext>
          <MomentsContext>
            <UploadQueueContext>
              <ViewerContext>
                <RootLayoutNav />
              </ViewerContext>
            </UploadQueueContext>
          </MomentsContext>
        </AuthContext>
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
}
