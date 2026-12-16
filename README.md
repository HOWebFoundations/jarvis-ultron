# Jarvis and Ultron

A two-advisor voice app for a tablet. One is careful, one is bold, and you decide.

- Opens full screen and can be installed from Chrome (menu, then "Install app" or "Add to Home screen").
- Needs your own Claude API key, typed once into Menu, Setup. The key is stored on that device only and is sent only to Claude.
- Say "Jarvis" or "Ultron", wait for the answer ("Sir?" or "Speak."), then ask. Or tap the talk button.
- Their names are picked out of the room on the device itself. Nothing you say leaves the device until you call one of them.
- Memory, tasks and history are kept on the device. An optional private repository can hold a longer briefing and work prepared overnight.
- Nothing is sent to anyone until you tap Approve on a draft.

## Credits

The on-device listener in `ear/` is vosk-browser 0.0.8 with the model vosk-model-small-en-us-0.15, both under the Apache License 2.0. The model was developed by Alpha Cephei Inc. See `ear/NOTICE.md`.
