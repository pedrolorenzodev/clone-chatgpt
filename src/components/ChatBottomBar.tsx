import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { FlashList } from "@shopify/flash-list";
import {
  ArrowUp,
  AudioLines,
  Camera,
  Image,
  Mic,
  Paperclip,
  Plus,
} from "lucide-react-native";
import React, { useCallback, useMemo, useRef, useState } from "react";
import {
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";
import { useKeyboardHandler } from "react-native-keyboard-controller";
import { useSharedValue } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { runOnJS } from "react-native-worklets";
import { attachmentsDATA } from "../../utils";

export const ChatBottomBar = () => {
  const [query, setQuery] = useState("");
  const keyboardWasOpen = useSharedValue(false);
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const inputRef = useRef<TextInput>(null);
  const { top } = useSafeAreaInsets();
  const { height: screenHeight } = useWindowDimensions();

  const headerHeight = 45 + 6; // Height of ChatHeader + margin
  const expandedSnapPoint = screenHeight - top - headerHeight;
  const snapPoints = useMemo(
    () => ["50%", expandedSnapPoint],
    [expandedSnapPoint],
  );

  const presentBottomSheet = useCallback(() => {
    bottomSheetRef.current?.present();
  }, []);

  useKeyboardHandler(
    {
      onEnd: (e) => {
        "worklet";
        if (e.progress === 0 && keyboardWasOpen.value) {
          runOnJS(presentBottomSheet)();
        }
      },
    },
    [presentBottomSheet],
  );

  const openBottomSheet = useCallback(() => {
    if (Keyboard.isVisible()) {
      keyboardWasOpen.value = true;
      Keyboard.dismiss();
    } else {
      presentBottomSheet();
    }
  }, [presentBottomSheet, keyboardWasOpen]);

  const handleSheetDismiss = useCallback(() => {
    if (keyboardWasOpen.value) {
      inputRef.current?.focus();
      keyboardWasOpen.value = false;
    }
  }, [keyboardWasOpen]);

  // Porque backdropComponent es una prop del BottomSheetModal. Si renderBackdrop se recrea en cada render (como ahora), el modal detecta una "nueva" función y puede re-renderizar el backdrop innecesariamente. useCallback con [] asegura que la referencia sea estable.
  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1} // Esto provoca el fade gradual del overlay
        style={styles.backdrop}
      />
    ),
    [],
  );

  return (
    <View style={styles.container}>
      <Pressable
        style={({ pressed }) => [
          styles.addButton,
          { backgroundColor: pressed ? "#333" : "#212121" },
        ]}
        onPress={openBottomSheet}
      >
        <Plus size={26} color="#fff" />
      </Pressable>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholderTextColor="#B1B1B1"
          placeholder="Ask ChatGPT"
          nativeID="chat-input"
          autoFocus
          autoCorrect={false}
          multiline
          numberOfLines={10}
          textAlignVertical="center"
          onChangeText={(text) => setQuery(text)}
          value={query}
          keyboardAppearance="dark"
          ref={inputRef}
        />
        {query.length === 0 && (
          <Pressable
            style={({ pressed }) => [
              styles.micButton,
              { backgroundColor: pressed ? "#333" : "#212121" },
            ]}
          >
            <Mic size={24} color="#B1B1B1" />
          </Pressable>
        )}

        <View style={styles.sendWrapper}>
          <Pressable
            style={({ pressed }) => [
              styles.sendButton,
              { transform: pressed ? [{ scale: 0.92 }] : [] },
            ]}
          >
            {query.length === 0 ? (
              <AudioLines size={22} strokeWidth={2.6} color="#111111" />
            ) : (
              <ArrowUp size={20} strokeWidth={2.5} color="#111111" />
            )}
          </Pressable>
        </View>
      </View>

      <BottomSheetModal
        backgroundStyle={styles.sheetBackground}
        backdropComponent={renderBackdrop}
        enableDynamicSizing={false} // enableDynamicSizing genera automáticamente un snap point basado en la altura del contenido
        enablePanDownToClose
        handleIndicatorStyle={styles.handleIndicator}
        ref={bottomSheetRef}
        onDismiss={handleSheetDismiss}
        snapPoints={snapPoints}
      >
        <BottomSheetView style={styles.sheetView}>
          <View style={styles.actionButtonsRow}>
            <Pressable style={styles.actionButton}>
              <Camera size={24} color="#fff" />
              <Text style={styles.actionButtonLabel}>Camera</Text>
            </Pressable>
            <Pressable style={styles.actionButton}>
              <Image size={24} color="#fff" />
              <Text style={styles.actionButtonLabel}>Photos</Text>
            </Pressable>
            <Pressable style={styles.actionButton}>
              <Paperclip size={24} color="#fff" />
              <Text style={styles.actionButtonLabel}>Files</Text>
            </Pressable>
          </View>

          <View style={styles.separator} />

          <FlashList
            data={attachmentsDATA}
            showsVerticalScrollIndicator={false}
            scrollToOverflowEnabled
            scrollEnabled={false}
            renderItem={({ item, index }) => (
              <Pressable
                style={({ pressed }) => [
                  styles.attachmentItem,
                  { backgroundColor: pressed ? "#2D2D2D" : "transparent" },
                ]}
                key={index}
              >
                <item.icon size={24} key={index} color="#fff" />
                <View style={styles.attachmentItemContent}>
                  <Text style={styles.attachmentItemTitle}>{item.title}</Text>
                  {item.text && (
                    <Text
                      style={styles.attachmentItemText}
                      ellipsizeMode="tail"
                      numberOfLines={1}
                    >
                      {item.text}
                    </Text>
                  )}
                </View>
              </Pressable>
            )}
          />
        </BottomSheetView>
      </BottomSheetModal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    gap: 10,
  },
  addButton: {
    height: 45,
    width: 45,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 100,
    borderWidth: 1,
    borderColor: "#444444",
  },
  inputRow: {
    flexDirection: "row",
    flex: 1,
    alignItems: "center",
    backgroundColor: "#212121",
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#444444",
    paddingHorizontal: 6,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 10,
    lineHeight: 22,
  },
  micButton: {
    borderRadius: 100,
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  sendWrapper: {
    alignSelf: "stretch",
    justifyContent: "flex-end",
    paddingBottom: 5,
  },
  sendButton: {
    backgroundColor: "#fff",
    borderRadius: 100,
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },

  // BottomSheet content
  actionButtonsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  actionButton: {
    backgroundColor: "#444444",
    width: 108,
    height: 80,
    gap: 6,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  actionButtonLabel: {
    fontSize: 16,
    color: "#fff",
  },
  separator: {
    width: "100%",
    height: 1,
    backgroundColor: "#2D2D2D",
    marginTop: 25,
    marginBottom: 10,
  },
  attachmentItem: {
    width: "100%",
    paddingVertical: 15,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  attachmentItemContent: {
    flex: 1,
    paddingLeft: 15,
    gap: 4,
    justifyContent: "center",
  },
  attachmentItemTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#fff",
  },
  attachmentItemText: {
    fontSize: 14,
    color: "#AEAEAE",
  },

  // BottomSheetModal
  sheetBackground: {
    backgroundColor: "#151515",
  },
  backdrop: {
    backgroundColor: "rgba(255, 255, 255, 0.70)",
  },
  handleIndicator: {
    backgroundColor: "transparent",
  },
  sheetView: {
    // gap: 25,
  },
});

export default ChatBottomBar;
