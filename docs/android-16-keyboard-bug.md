# Android 16 (API 36) Emulator — Keyboard Not Showing

## The Bug

On **Android 16 (Baklava, API 36)** emulators, **Gboard renders only a floating suggestion toolbar** instead of the full virtual keyboard when focusing any `TextInput`. The full QWERTY layout never appears.

This is a known Gboard bug specific to the Android 16 emulator. It does **not** affect physical devices.

### Why the usual fixes don't work

| Fix | Works? | Why |
|-----|--------|-----|
| Settings → "Show virtual keyboard when physical keyboard is connected" | No | Android 16 **removed this GUI option** from Settings |
| `adb shell settings put secure show_ime_with_hard_keyboard 1` | No | Setting changes but Gboard still renders toolbar only |
| AVD config → Uncheck "Enable keyboard input" | No | Gboard bug persists regardless of hardware keyboard config |

## The Fix — Replace Gboard with HeliBoard

[HeliBoard](https://github.com/Helium314/HeliBoard) is an actively maintained open-source keyboard (fork of OpenBoard) that renders correctly on the Android 16 emulator.

### Steps

```bash
# 1. Download HeliBoard (latest release APK)
curl -L -o /tmp/HeliBoard.apk "https://github.com/Helium314/HeliBoard/releases/download/v3.6/HeliBoard_3.6-release.apk"

# 2. Install on emulator (replace emulator-5554 with your device ID)
adb -s emulator-5554 install /tmp/HeliBoard.apk

# 3. Enable HeliBoard as an input method
adb -s emulator-5554 shell ime enable helium314.keyboard/.latin.LatinIME

# 4. Set HeliBoard as the default keyboard
adb -s emulator-5554 shell ime set helium314.keyboard/.latin.LatinIME

# 5. Disable Gboard (prevents it from intercepting)
adb -s emulator-5554 shell pm disable-user --user 0 com.google.android.inputmethod.latin

# 6. Force soft keyboard to show alongside hardware keyboard (belt-and-suspenders)
adb -s emulator-5554 shell settings put secure show_ime_with_hard_keyboard 1
```

### How to find your emulator device ID

```bash
adb devices
# Look for "emulator-XXXX" in the list
```

### How to verify

1. Open any app with a text field (Chrome, Settings search, your app)
2. Tap the text field
3. A full QWERTY keyboard (HeliBoard) should appear at the bottom

### How to revert (if needed)

```bash
# Re-enable Gboard
adb -s emulator-5554 shell pm enable com.google.android.inputmethod.latin

# Set Gboard back as default
adb -s emulator-5554 shell ime set com.google.android.inputmethod.latin/com.android.inputmethod.latin.LatinIME
```

## Important Notes

- This fix needs to be **re-applied** if the emulator is wiped or recreated
- HeliBoard is open-source and lightweight — no Google dependencies
- The IME ID for HeliBoard is: `helium314.keyboard/.latin.LatinIME`
- This was tested and confirmed working on: API 36 (Baklava), build `BE4B.251210.005`
- Check for newer HeliBoard releases at: https://github.com/Helium314/HeliBoard/releases

---

## PROMPT:

Copy and paste this to Claude Code if you hit the same bug on a different machine:

```
My Android 16 (API 36) emulator is not showing the virtual keyboard. When I tap
a TextInput, only a small Gboard suggestion toolbar appears — never the full
QWERTY keyboard. This is a known Gboard bug on Android 16 emulators.

Fix this by:
1. Download HeliBoard APK from GitHub (latest release from Helium314/HeliBoard)
2. Install it on the emulator via ADB
3. Enable and set HeliBoard as the default IME (ID: helium314.keyboard/.latin.LatinIME)
4. Disable Gboard (com.google.android.inputmethod.latin)
5. Set show_ime_with_hard_keyboard to 1

Run `adb devices` first to get my emulator device ID, and target all commands
to that specific device with -s flag. Verify the fix with a screenshot after.
```
