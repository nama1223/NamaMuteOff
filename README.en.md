[日本語](README.md) | [English](README.en.md)

# NamaMuteOff

A PWA that periodically plays a barely audible mosquito tone to prevent a speaker from turning itself off automatically.

A wired speaker may power off when the signal stays silent for a while.
NamaMuteOff keeps playing short high-frequency tones at regular intervals,
so the speaker judges that a signal is present and stays on.

## Links
- Web app: https://nama1223.com/NamaMuteOff/
- Store page: https://nama1223.com/Store/NamaMuteOff/NamaMuteOffStore.html
- Nama Studio top: https://nama1223.com/

## How to use

1. Connect the speaker with a cable.
2. Press "Start". The defaults (18kHz, volume 0.100, every 30 seconds) are
   the conditions verified to keep the speaker on. Set your device volume
   to about half.
3. Press "Stop" to stop.

Tones are scheduled up to 10 minutes ahead, so timer throttling while the
screen is inactive has little effect.

## Caution

- The high-frequency tone may be audible to people and pets. Take extra
  care when others are nearby.
- Do not turn the volume up too far just because you cannot hear it. It may
  damage the speaker or your ears.
- If the speaker still powers off, raise the volume gradually or lower the
  frequency.
- If the tone bothers you, raise the frequency or lower the volume, but
  going too far may stop it from avoiding the silence detection.
