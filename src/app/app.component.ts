import { Component, OnInit, NgZone } from '@angular/core';
import { Router } from '@angular/router';
import { parseCommand } from './utils/command-parser';
import { VoiceService } from './voice.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  isActive = false;
  status = 'Say, Namaskar Brahma ji';

  constructor(
    private voice: VoiceService,
    private router: Router,
    private zone: NgZone,
  ) {}

  ngOnInit() {
    setTimeout(() => {
      this.voice.start();
    }, 1000);

    this.voice.command$.subscribe((command) => {
      this.handleVoice(command);
    });
  }

  handleVoice(command: string) {
    console.log('Command:', command);

    // ✅ WAKE WORD
    const isWake =
      /(namaskar|namaste)/.test(command) &&
      /(brahma|bramha|brahama)/.test(command);

    // 🔴 FIRST TIME ONLY
    if (!this.isActive) {
      if (isWake) {
        this.isActive = true;
        this.status = 'Always Listening';

        this.voice.speak('Pranam Parth, ab main hamesha sun raha hoon');
      }
      return;
    }

    // 🟢 ALWAYS ACTIVE MODE (NO TIMER 🔥)
    const action = parseCommand(command);
    this.handleAction(action);
  }

  handleAction(action: any) {
    const prefix = 'Jaisi aapki agya. ';

    if (action.type === 'GREETING') {
      this.voice.speak(prefix + 'Namaskar Rameshwar, kya sahayata karu');
    }

    if (action.type === 'NAVIGATE') {
      this.zone.run(() => {
        this.router.navigate([action.route]);
      });

      const routeName = action.route.split('/').pop();
      this.voice.speak(prefix + 'Opening ' + routeName);
    }

    if (action.type === 'FORM') {
      window.dispatchEvent(new CustomEvent('voiceForm', { detail: action }));
      this.voice.speak(prefix + 'Filling ' + action.field);
    }

    if (action.type === 'SUBMIT') {
      window.dispatchEvent(new Event('voiceSubmit'));
      this.voice.speak(prefix + 'Form submitted');
    }

    if (action.type === 'CLEAR') {
      window.dispatchEvent(new Event('voiceClear'));
      this.voice.speak(prefix + 'Form cleared');
    }

    if (action.type === 'UNKNOWN') {
      const responses = [
        'Kripya fir se kahiye',
        'Agya samajh nahi aayi',
        'Thoda aur spasht boliye'
      ];

      const random = responses[Math.floor(Math.random() * responses.length)];
      this.voice.speak(random);
    }
  }
}