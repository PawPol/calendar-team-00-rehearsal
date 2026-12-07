import assert from 'node:assert/strict';
import test from 'node:test';
import {initialState} from '../src/track.mjs';
import {applyStudent} from '../src/student-feature.mjs';
import {withPracticeEvents} from '../exercises/practice-events.mjs';

test('Suggest for me writes a generic suggest: message to the activity log', () => {
  const state = withPracticeEvents(initialState());
  const {activity} = applyStudent(state, 'student.suggest', {feature: 'first-choice'});
  assert.equal(activity, 'Asked for a suggestion on a workshop event card.');
});
