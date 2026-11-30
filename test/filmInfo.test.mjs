import test from 'node:test'
import assert from 'node:assert/strict'
import { filmInfo, formatMinutes, formatVote } from '../src/lib/filmInfo.js'

test('formatMinutes', () => {
  assert.equal(formatMinutes(116), '1 h 56 min')
  assert.equal(formatMinutes(120), '2 h')
  assert.equal(formatMinutes(45), '45 min')
  assert.equal(formatMinutes(null), '')
  assert.equal(formatMinutes(0), '')
})

test('formatVote', () => {
  assert.equal(formatVote(8.2), 'Voto 8,2')
  assert.equal(formatVote(7), 'Voto 7,0')
  assert.equal(formatVote(null), '')
})

test('filmInfo with every field', () => {
  const info = filmInfo({
    name: 'Alien',
    year: 1979,
    minutes: 116,
    rating: 'IT-T',
    communityRating: 8.2,
    genres: ['Horror', 'Fantascienza', 'Thriller', 'Azione'],
    cast: ['Tom Skerritt', 'Sigourney Weaver'],
    overview: 'Una nave mineraria...',
  })
  assert.deepEqual(info, {
    title: 'Alien',
    meta: '1979  ·  1 h 56 min  ·  IT-T  ·  Voto 8,2  ·  Horror, Fantascienza, Thriller',
    cast: 'Con: Tom Skerritt, Sigourney Weaver',
    overview: 'Una nave mineraria...',
  })
})

test('filmInfo skips missing fields', () => {
  assert.deepEqual(filmInfo({ name: 'X', year: 2001 }), { title: 'X', meta: '2001', cast: '', overview: '' })
  assert.deepEqual(filmInfo(null), { title: '', meta: '', cast: '', overview: '' })
})
