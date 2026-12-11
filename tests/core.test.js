import {test} from 'node:test';import assert from 'node:assert/strict';import * as c from '../src/core.js';
test('identical docs are nearest; empty vectors safe',()=>{const v=c.vectors(['wave coast','wave coast','database']);assert.ok(Math.abs(c.cosine(v.values[0],v.values[1])-1)<1e-9);assert.equal(c.cosine(v.values[0],v.values[2]),0);assert.equal(c.neighbors(['a','a','b'])[0].matches[0].index,1);assert.equal(c.cosine([0],[0]),0)});

test('Unicode word tokens are preserved and zero similarities have no edge', () => {
  const map=c.buildMap(['Волна берег','волна','日本語','!!!!']);
  assert.ok(map.vocab.includes('волна'));
  assert.ok(map.vocab.includes('日本語'));
  assert.deepEqual(map.documents[0].matches.map(x=>x.index),[1]);
  assert.deepEqual(map.documents[2].matches,[]);
  assert.deepEqual(map.documents[3].matches,[]);
});

test('the threshold is inclusive and a 100% filter preserves identical documents', () => {
  assert.deepEqual(c.buildMap(['a b','a b','a c'],1).documents.map(row=>row.matches.map(match=>match.index)),[[1],[0],[]]);
  assert.throws(()=>c.buildMap(['a','b'],1.01),RangeError);
  assert.throws(()=>c.cosine([1,0],[1]),RangeError);
});
