"""Synthesize original nonverbal cat calls. Run with Python 3 and FFmpeg."""
from math import exp, sin, pi, tanh
from pathlib import Path
import subprocess
import array

# Each syllable has a duration in ms, pitch contour in Hz and two vowel targets.
calls = {
    'idle': [(360, 345, 392, 354, 'mu')],
    'happy': [(155, 410, 560, 520, 'mi'), (225, 490, 645, 565, 'ia')],
    'confused': [(345, 346, 308, 498, 'mu')],
    'cheer': [(180, 345, 433, 405, 'ma'), (310, 496, 620, 528, 'ao')],
    'laugh': [(125, 530, 564, 456, 'ia'), (122, 515, 555, 438, 'ia'), (145, 465, 500, 384, 'ia')],
    'win': [(166, 392, 465, 450, 'mi'), (148, 493, 545, 510, 'ia'), (385, 570, 685, 598, 'au')],
    'proud': [(190, 402, 469, 456, 'mm'), (250, 461, 533, 410, 'mu')],
    'sleep': [(635, 313, 403, 228, 'au')],
    'cry': [(245, 448, 388, 341, 'mi'), (305, 386, 335, 266, 'iu')],
    'curious': [(150, 354, 402, 375, 'mi'), (235, 401, 455, 568, 'iu')],
    'surprise': [(233, 362, 700, 554, 'oa')],
    'shy': [(170, 385, 495, 430, 'mi'), (210, 407, 450, 330, 'im')],
}
formants = {'m': (320, 1060), 'a': (980, 1690), 'o': (670, 1220),
            'i': (480, 2740), 'u': (425, 1120)}
rate = 24000
out = Path(__file__).resolve().parents[1] / 'public/audio/mera'
out.mkdir(parents=True, exist_ok=True)
for name, syllables in calls.items():
    for variant, transpose in enumerate([1, .94, 1.055]):
        samples = array.array('h')
        for duration, start, peak, end, vowels in syllables:
            count = round(duration * rate / 1000 / transpose)
            phase = 0
            for i in range(count):
                t = i / count
                freq = (start*(1-t)**2 + 2*peak*t*(1-t) + end*t*t) * transpose
                freq *= 1 + .018*sin(36*i/rate)
                phase += 2*pi*freq/rate
                blend = min(1, t*1.55)
                f1, f2 = [a+(b-a)*blend for a,b in zip(*(formants[v] for v in vowels))]
                wave = .42*sin(phase)
                for h in range(2, 11):
                    power = exp(-((h*freq-f1)/320)**2) + .42*exp(-((h*freq-f2)/420)**2)
                    wave += power*sin(h*phase)/h**.6
                envelope = min(1, t*8, (1-t)*4) * (1-.22*t)
                samples.append(round(22600 * envelope * tanh(wave)))
            samples.extend([0]*960)
        subprocess.run(['ffmpeg','-loglevel','error','-y','-f','s16le','-ar',str(rate),
                        '-ac','1','-i','pipe:0','-b:a','64k',str(out/f'{name}-{variant}.mp3')],
                       input=samples.tobytes(),check=True)
