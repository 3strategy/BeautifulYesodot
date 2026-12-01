import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { newAnimals, setAge, snippetOrder, snippetTemplate, expandSnippet, newPersistence, persistAction, queryAnimal, navigationMeaning, normalizeCode } from '../astro/src/lib/object-lab.ts';

test('downloadable gs retains full method bodies and independent linked placeholders', () => {
  const source = fs.readFileSync(new URL('../cs/gs.snippet', import.meta.url), 'utf8');
  const template = snippetTemplate(source);
  const result = expandSnippet(template, { type: 'int', field: 'age', name: 'Age' });
  assert.match(result, /public int GetAge\(\)\s*\{\s*return age;/);
  assert.match(result, /public void SetAge\(int value\)\s*\{\s*age = value;/);
  assert.ok(!result.includes('=>'));
  const independentlyNamed = expandSnippet(template, { type: 'string', field: 'name', name: 'Guy1' });
  assert.match(independentlyNamed, /string GetGuy1/);
  assert.match(independentlyNamed, /return name;/);
  assert.deepEqual(snippetOrder.gs, ['type', 'field', 'name']);
});
test('a new instance has independent state; an alias targets the same instance', () => {
  const animals = newAnimals(); const alias = animals[0];
  setAge(alias, 7, false);
  assert.equal(animals[0].age, 7); assert.equal(animals[1].age, 4);
  const read = animals[0].age;
  assert.equal(read, 7); assert.equal(animals[0].age, 7);
});
test('auto-property only preserves a trivial accessor; guard is real behavior', () => {
  const guarded = { name: 'x', age: 2 }, automatic = { name: 'x', age: 2 };
  assert.equal(setAge(guarded, -1, true), false);
  setAge(automatic, -1, false);
  assert.equal(guarded.age, 2); assert.equal(automatic.age, -1);
  setAge(guarded, 0, true); assert.equal(guarded.age, 0);
});
test('migration, schema, tracking and persistence are distinct transitions', () => {
  const state = newPersistence();
  persistAction(state, 'save'); assert.deepEqual(state.rows, []);
  persistAction(state, 'migration'); assert.equal(state.schema, false);
  persistAction(state, 'update'); assert.deepEqual(state.rows, []);
  persistAction(state, 'add'); assert.deepEqual(state.rows, []);
  persistAction(state, 'save'); assert.deepEqual(state.rows, [{ id: 1, name: 'נורי' }]);
  persistAction(state, 'rename'); assert.equal(state.rows[0].name, 'נורי');
  persistAction(state, 'save'); assert.equal(state.rows[0].name, 'נורי החדש');
  assert.equal(state.rows.length, 1);
});
test('navigation distinguishes missing relationship from unloaded reference', () => {
  const unloaded = queryAnimal(1, false), loaded = queryAnimal(1, true), unassigned = queryAnimal(null, true);
  assert.equal(unloaded.keeper, null); assert.equal(unloaded.keeperId, 1);
  assert.equal(loaded.keeper.name, 'צוות המקלט');
  assert.equal(unassigned.keeperId, null); assert.equal(unassigned.keeper, null);
  assert.notEqual(navigationMeaning(unloaded), navigationMeaning(unassigned));
  assert.equal(queryAnimal(2, true).keeper.name, 'דנה');
});
test('caller checks ignore formatting without removing whitespace inside string values', () => {
  assert.equal(normalizeCode('animal.Name = "נורי";'), 'animal.Name="נורי";');
  assert.notEqual(normalizeCode('animal.Name = "נ ורי";'), 'animal.Name="נורי";');
});
