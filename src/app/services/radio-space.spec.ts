import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { RadioService } from './radio.service';

describe('radio keyboard: Space', () => {
  it('presses a focused button, and still raises the throttle when no button has the focus', () => {
    const radio = TestBed.inject(RadioService);
    const button = document.body.appendChild(document.createElement('button'));
    const press = (on: Element): KeyboardEvent => {
      const e = new KeyboardEvent('keydown', { code: 'Space', bubbles: true, cancelable: true });
      on.dispatchEvent(e);
      on.dispatchEvent(new KeyboardEvent('keyup', { code: 'Space', bubbles: true }));
      return e;
    };
    const onButton = press(button);
    expect(onButton.defaultPrevented).toBe(false);
    expect(radio.keys['Space']).toBeFalsy();

    const onPage = new KeyboardEvent('keydown', { code: 'Space', bubbles: true, cancelable: true });
    document.body.dispatchEvent(onPage);
    expect(onPage.defaultPrevented).toBe(true);
    expect(radio.keys['Space']).toBe(true);
    button.remove();
  });
});
