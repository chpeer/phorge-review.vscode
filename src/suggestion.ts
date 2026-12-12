/** Escapes text so a snippet inserts it literally. */
function escapeSnippet(text: string): string {
  return text.replace(/[\\$}]/g, '\\$&');
}

/**
 * Builds the snippet for a suggested change: the lines in a Remarkup code block, with the cursor at the start of the
 * first one. Conduit can't set Phabricator's own suggested-edit field, so the suggestion is a plain code block.
 * If the cursor's line already has text, the block starts after a blank line.
 */
export function suggestionSnippet(lines: string): string {
  return '${TM_CURRENT_LINE/.+/\n\n/}```\n$0' + escapeSnippet(lines) + '\n```\n';
}
