const splitLines = (text: string): string[] => (text === '' ? [] : text.replace(/\n$/, '').split('\n'));

/**
 * Puts a suggested edit, as a boxed fenced block, before the comment text. When the current lines are known the block is
 * a diff (removed lines, then added lines) so the change is highlighted; otherwise it is the plain suggested code.
 * The fence is longer than any backtick run inside the block so the content can't close it early.
 */
export function withSuggestion(c: { content: string; suggestion?: string }, currentLines?: string[]): string {
  if (c.suggestion === undefined) {
    return c.content;
  }
  const added = splitLines(c.suggestion);
  const lines = currentLines ? [...currentLines.map((l) => `-${l}`), ...added.map((l) => `+${l}`)] : added;
  const longestRun = Math.max(2, ...lines.map((l) => Math.max(0, ...(l.match(/`+/g) ?? []).map((r) => r.length))));
  const fence = '`'.repeat(longestRun + 1);
  const block = [`**Suggested change**`, `${fence}${currentLines ? 'diff' : ''}`, ...lines, fence];
  // A blockquote gives the suggestion a bordered box; the rule then separates it from the reviewer's explanation.
  return `${block.map((l) => `> ${l}`.trimEnd()).join('\n')}\n\n---\n\n${c.content}`;
}
