import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { ViewStore } from '../state/view.store';
import { FlightService } from './flight.service';
import { PlaybackService } from './playback.service';
import { RadioService } from './radio.service';
import { SceneService } from './scene.service';
import { ShortcutsService } from './shortcuts.service';
import { SimulatorService } from './simulator.service';
import { ToastService } from './toast.service';

describe('keyboard shortcuts', () => {
  it('Enter arms the simulator from the page, and only presses a button, heading or link that has the focus', () => {
    const toggleArmed = vi.fn();
    TestBed.configureTestingModule({
      providers: [
        { provide: SimulatorService, useValue: { toggleArmed } },
        { provide: PlaybackService, useValue: {} },
        { provide: FlightService, useValue: {} },
        { provide: ViewStore, useValue: {} },
        { provide: RadioService, useValue: { isTyping: () => false } },
        { provide: SceneService, useValue: { pin: signal(null) } },
        { provide: ToastService, useValue: {} },
      ],
    });
    TestBed.inject(ShortcutsService).bind();
    const button = document.body.appendChild(document.createElement('button'));
    const icon = button.appendChild(document.createElement('span'));
    const enter = (on: Element): boolean =>
      on.dispatchEvent(new KeyboardEvent('keydown', { code: 'Enter', key: 'Enter', bubbles: true }));
    enter(button);
    enter(icon);
    expect(toggleArmed).not.toHaveBeenCalled();
    button.remove();
    for (const html of ['<summary>Advanced</summary>', '<a href="#">Help</a>', '<div role="button">Pick</div>']) {
      document.body.insertAdjacentHTML('beforeend', html);
      const control = document.body.lastElementChild!;
      enter(control);
      expect(toggleArmed, html).not.toHaveBeenCalled();
      control.remove();
    }
    enter(document.body);
    expect(toggleArmed).toHaveBeenCalledOnce();
  });
});
