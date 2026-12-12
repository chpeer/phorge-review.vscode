import * as assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { suggestionSnippet } from '../suggestion';

describe('suggestionSnippet', () => {
  it('wraps the lines in a code block with the cursor before the first line', () => {
    assert.equal(suggestionSnippet('a\n  b'), '${TM_CURRENT_LINE/.+/\n\n/}```\n$0a\n  b\n```\n');
  });

  it('escapes snippet syntax in the lines', () => {
    assert.equal(suggestionSnippet('${x} \\ $1'), '${TM_CURRENT_LINE/.+/\n\n/}```\n$0\\${x\\} \\\\ \\$1\n```\n');
  });
});
