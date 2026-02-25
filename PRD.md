# PRD.md — ChatGPT Clone (Learning Project)

## Overview

A pixel-accurate UI clone of the ChatGPT mobile app, built with Expo Router on iOS and Android. The project is purely visual — no real API calls, no auth, all data is hardcoded. The goal is to learn React Native and Expo by replicating a real-world, production-quality app screen by screen.

## Important note on visual references

**Do not assume or describe specific positions, layout details, or visual properties of any UI element.** The developer works with the real ChatGPT app open on their device and is the source of truth for all visual decisions. Screenshots of each screen and state are stored in `specs/references/` and should be consulted via the UI-Analyzer sub-agent when needed (see CLAUDE.md).

## Scope and constraints

- **Platforms:** iOS and Android only (no web target for now)
- **Auth:** None. App launches directly into the Chat screen.
- **Data:** 100% hardcoded. No API integration, no state management libraries.
- **Logic:** UI behavior only (animations, gestures, open/close states). No real business logic.

---

## Phase 1 — ChatScreen (current)

Replicate the ChatGPT main chat screen with full visual accuracy and correct UI behavior. No message sending logic — all chat content is hardcoded.

### Elements to implement (in order)

1. **Header bar** — visual only
2. **Message list** — scrollable, hardcoded messages, user and assistant styles
3. **Bottom input bar** — text input, action icons, active/inactive send button state
4. **Overall screen behavior** — dark theme, safe areas, keyboard avoiding

---

## Phase 2 — Sidebar

Implement the sidebar drawer. Open/close animation and gesture must work. All content is hardcoded and visual only.

### Elements to implement

1. **Slide-in drawer** — animates in from the left, overlay/scrim behind it, swipe-to-close gesture
2. **Sidebar content** — header, new chat button, hardcoded conversation history grouped by date, footer

---

## Out of scope (for now)

- Model switching logic
- Sending / receiving real messages
- Authentication or user accounts
- Persistent storage
- Web platform
