import { Injectable, NgZone } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class VoiceService {
  private recognition: any;
  private isListening = false;

  public command$ = new Subject<string>();
  private voices: SpeechSynthesisVoice[] = [];

  constructor(private zone: NgZone) {

    // 🔥 load voices
    this.voices = speechSynthesis.getVoices();
    speechSynthesis.onvoiceschanged = () => {
      this.voices = speechSynthesis.getVoices();
    };

    const SpeechRecognition =
      (window as any).webkitSpeechRecognition ||
      (window as any).SpeechRecognition;

    this.recognition = new SpeechRecognition();

    this.recognition.continuous = true;
    this.recognition.lang = 'en-US';

    this.recognition.onresult = (event: any) => {
      this.zone.run(() => {
        const text =
          event.results[event.results.length - 1][0].transcript
            .trim()
            .toLowerCase();

        if (!text || text.length < 2) return;

        console.log('Heard:', text);
        this.command$.next(text);
      });
    };

    // 🔥 ERROR HANDLING
    this.recognition.onerror = (event: any) => {
      console.log('Voice error:', event.error);
    };

    // 🔥 AUTO RESTART
    this.recognition.onend = () => {
      if (this.isListening) {
        setTimeout(() => this.recognition.start(), 500);
      }
    };
  }

  start() {
    if (!this.isListening) {
      this.isListening = true;
      try {
        this.recognition.start();
        console.log('Voice started');
      } catch (e) {
        console.log('Already started');
      }
    }
  }

  stop() {
    this.isListening = false;
    this.recognition.stop();
  }

  speak(text: string) {
    const msg = new SpeechSynthesisUtterance(text);

    // 🔥 MALE VOICE SELECTOR (THANOS STYLE)
    const maleVoice = this.voices.find(v =>
      v.name.toLowerCase().includes('david') ||   // Windows male
      v.name.toLowerCase().includes('male') ||
      v.name.toLowerCase().includes('google uk english male') ||
      v.name.toLowerCase().includes('alex')       // Mac male
    );

    if (maleVoice) {
      msg.voice = maleVoice;
    }

    // 🔥 THANOS STYLE SETTINGS
    msg.lang = 'en-US';
    msg.pitch = 0.6;   // ⬇ deep voice
    msg.rate = 0.7;    // ⬇ slow बोलना
    msg.volume = 1;

    speechSynthesis.cancel();
    speechSynthesis.speak(msg);
  }
}