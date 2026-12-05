# Тихие щелчки клавиши и мыши по времени из sounds.json, затем окончательное сжатие.
# Порядок: cd site && npx vite build --mode slides
#   cd video && node rec.mjs ../dist-slides ../src/fonts "$PWD/raw.mp4"   (--probe — только кадры-пробы в папку)
#   python3 mix.py 27
import json, pathlib, subprocess, sys, wave
import numpy as np

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE.parents[1] / 'слайды' / 'Видео — қалай жүргізу.mp4'
data = json.loads((HERE / 'sounds.json').read_text())
RATE = 44100
track = np.zeros(int(data['length'] * RATE) + RATE // 2, dtype=np.float64)
rng = np.random.default_rng(7)


def noise(sec, tau, smooth):
    n = int(sec * RATE)
    x = rng.standard_normal(n)
    x = np.convolve(x, np.ones(smooth) / smooth, mode='same')
    return x / np.abs(x).max() * np.exp(-np.arange(n) / RATE / tau)


def thump(sec, freq, tau):
    t = np.arange(int(sec * RATE)) / RATE
    return np.sin(2 * np.pi * freq * t) * np.exp(-t / tau)


def put(at, x, gain):
    i = int(at * RATE)
    track[i:i + len(x)] += x[: len(track) - i] * gain


for at, kind in data['sounds']:
    if kind == 'key':  # нажатие и отпускание
        put(at, noise(0.05, 0.007, 5), 0.17)
        put(at, thump(0.07, 190, 0.016), 0.15)
        put(at + 0.095, noise(0.03, 0.004, 3), 0.06)
    else:
        put(at, noise(0.025, 0.003, 2), 0.14)
        put(at + 0.07, noise(0.02, 0.0025, 2), 0.07)

wav = HERE / 'clicks.wav'
with wave.open(str(wav), 'wb') as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(RATE)
    w.writeframes((np.clip(track, -1, 1) * 32767).astype('<i2').tobytes())

crf = sys.argv[1] if len(sys.argv) > 1 else '27'
subprocess.run([
    'ffmpeg', '-y', '-loglevel', 'error', '-i', str(HERE / 'raw.mp4'), '-i', str(wav),
    '-vf', 'scale=in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', crf, '-profile:v', 'high',
    '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv',
    '-c:a', 'aac', '-b:a', '96k', '-shortest', '-movflags', '+faststart', str(OUT),
], check=True)
print(OUT, round(OUT.stat().st_size / 1e6, 1), 'МБ,', round(data['length'], 1), 'с, щелчков', len(data['sounds']))
