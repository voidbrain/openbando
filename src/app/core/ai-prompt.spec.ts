import { describe, expect, it } from 'vitest';
import { SYSTEM_PROMPT, buildContext } from './ai-prompt';
import { emptySpec } from './site-spec';

describe('what the assistant sends to the AI server (B-083)', () => {
  it("never carries the bando's own name, which can be an address", () => {
    const address = 'Via Invented 12, Testville';
    const spec = emptySpec({ lat: 45.4642, lon: 9.19 }, address);
    const request = `${SYSTEM_PROMPT}\n\n${buildContext(spec, '')}`;
    expect(request).not.toContain(address);
    expect(request).not.toContain('Invented');
  });
});
