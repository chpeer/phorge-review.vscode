import * as assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { withSuggestion } from '../suggestion';

describe('withSuggestion', () => {
  it('ShowsSuggestionBeforeReviewCommentary', () => {
    const body = withSuggestion({ content: 'use const', suggestion: 'const x = 1;\n' });

    assert.equal(body, '> **Suggested change**\n> ```\n> const x = 1;\n> ```\n\n---\n\nuse const');
  });

  it('LeavesCommentUnchangedWithoutSuggestion', () => {
    assert.equal(withSuggestion({ content: 'plain' }), 'plain');
  });

  it('UsesLongerFenceThanBackticksInSuggestion', () => {
    const body = withSuggestion({ content: 'c', suggestion: 'x = ```y```' });

    assert.equal(body, '> **Suggested change**\n> ````\n> x = ```y```\n> ````\n\n---\n\nc');
  });

  it('ShowsRemovedThenAddedLinesAsDiffBeforeCommentaryWhenCurrentLinesKnown', () => {
    const body = withSuggestion({ content: 'use const', suggestion: 'const x = 1;\nconst y = 2;\n' }, ['var x = 1;']);

    assert.equal(body, '> **Suggested change**\n> ```diff\n> -var x = 1;\n> +const x = 1;\n> +const y = 2;\n> ```\n\n---\n\nuse const');
  });

  it('ShowsOnlyRemovedLinesWhenSuggestionDeletesCode', () => {
    const body = withSuggestion({ content: 'drop it', suggestion: '' }, ['debugger;']);

    assert.equal(body, '> **Suggested change**\n> ```diff\n> -debugger;\n> ```\n\n---\n\ndrop it');
  });
});
