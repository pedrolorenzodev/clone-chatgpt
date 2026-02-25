import { ChatBottomBar } from "@/components/ChatBottomBar";
import { ChatEmptyState } from "@/components/ChatEmptyState";
import { ChatHeader } from "@/components/ChatHeader";
import { FlashList } from "@shopify/flash-list";
import React from "react";
import { StyleSheet } from "react-native";
import {
  KeyboardAvoidingView,
  KeyboardGestureArea,
  useReanimatedKeyboardAnimation,
} from "react-native-keyboard-controller";
import Animated, {
  interpolate,
  useAnimatedStyle,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { DATA } from "../../../utils";

export const ChatScreen = () => {
  const { bottom } = useSafeAreaInsets();
  const { progress } = useReanimatedKeyboardAnimation();
  const [layoutHeight, setLayoutHeight] = React.useState(0);

  const animatedStyle = useAnimatedStyle(() => ({
    // - progress es un shared value de Reanimated que va de 0 (teclado oculto) a 1 (teclado visible)
    paddingBottom: interpolate(progress.value, [0, 1], [bottom, 12]), // - interpolate mapea ese rango: cuando progress es 0 -> paddingBottom es bottom (safe area), cuando es 1 -> paddingBottom es 12
  }));

  const lytheight = (e: any) => {
    return e.nativeEvent.layout.height;
  };

  return (
    <KeyboardGestureArea
      interpolator="linear"
      textInputNativeID="chat-input"
      style={styles.flex}
    >
      <KeyboardAvoidingView
        style={styles.flex}
        behavior="padding"
        // keyboardVerticalOffset={-(bottom - 15)}
      >
        <Animated.View style={[styles.screen, animatedStyle]}>
          <ChatHeader />
          <FlashList
            data={DATA}
            renderItem={({ item }) => <></>}
            ListEmptyComponent={<ChatEmptyState layoutHeight={layoutHeight} />}
            style={styles.listContainer}
            contentContainerStyle={styles.listContent}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="interactive"
            onLayout={(e) => setLayoutHeight(lytheight(e))}
            indicatorStyle="black"
            // keyExtractor={() => }
            // add useMappingHelper to ChatMessage component
          />
          <ChatBottomBar />
        </Animated.View>
      </KeyboardAvoidingView>
    </KeyboardGestureArea>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  screen: {
    flex: 1,
    backgroundColor: "#000",
  },
  listContainer: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
});

export default ChatScreen;
