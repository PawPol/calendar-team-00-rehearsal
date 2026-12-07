import assert from 'node:assert/strict';
import test from 'node:test';
import {initialState, studentCandidates} from '../src/track.mjs';
import {shortlist} from '../src/student-feature.mjs';
import * as card from '../src/features/first-choice.mjs';
import {withPracticeEvents} from '../exercises/practice-events.mjs';

test('the saved starting choice ranks first through scoreChoices', () => {
  const eligible = shortlist(card, studentCandidates(withPracticeEvents(initialState())));
  const last = eligible.at(-1);
  const ranked = card.scoreChoices(eligible, {choice: last.id, observations: {}});
  assert.equal(ranked[0].id, last.id);
});
