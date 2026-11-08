import test from 'node:test'
import assert from 'node:assert/strict'
import { languageName, trackLabels, audioTrackPosition } from '../src/lib/trackLabels.js'

test('languageName: own-language names, unknown -> null', () => {
  assert.equal(languageName('ita'), 'Italiano')
  assert.equal(languageName('ENG'), 'English')
  assert.equal(languageName('xyz'), null)
  assert.equal(languageName(''), null)
})

test('trackLabels: language names, suffix only for duplicates', () => {
  const audio = [
    { index: 1, language: 'ita', displayTitle: 'Ita - AC3 - 5.1 - Default' },
    { index: 2, language: 'eng', displayTitle: 'Eng - AC3 - 5.1' },
    { index: 3, language: 'eng', displayTitle: 'Eng - AAC - Stereo' },
  ]
  assert.deepEqual(trackLabels(audio, 'audio').map(t => t.label), ['Italiano', 'English (AC3 5.1)', 'English (AAC Stereo)'])
})

test('trackLabels: forced subtitles, unknown language, identical tracks', () => {
  const subs = [
    { index: 4, language: 'ita', displayTitle: 'Ita - SUBRIP', isForced: true },
    { index: 5, language: '', displayTitle: 'Commento - SUBRIP' },
    { index: 6, language: 'eng', displayTitle: 'Eng' },
    { index: 7, language: 'eng', displayTitle: 'Eng' },
    { index: 8, language: '', displayTitle: '' },
  ]
  assert.deepEqual(trackLabels(subs, 'subtitle').map(t => t.label),
    ['Italiano (forzati)', 'Commento', 'English', 'English 2', 'Sottotitoli 5'])
})

test('audioTrackPosition: matches by language, by order only without languages', () => {
  // Aliens: English first in the file, Italian default second; webOS lists the default first.
  const streams = [
    { index: 0, type: 'Video' },
    { index: 1, type: 'Audio', language: 'eng' },
    { index: 2, type: 'Audio', language: 'ita' },
    { index: 3, type: 'Subtitle', language: 'eng' },
  ]
  const webos = [{ language: 'it' }, { language: 'en' }]
  assert.equal(audioTrackPosition(streams, 2, webos), 0)
  assert.equal(audioTrackPosition(streams, 1, webos), 1)
  assert.equal(audioTrackPosition(streams, 1, [{ language: 'eng' }, { language: 'ita' }]), 0)
  // same language twice: their order; German as 'ger' in the file and 'de' in the element
  const two = [
    { index: 1, type: 'Audio', language: 'ger' },
    { index: 2, type: 'Audio', language: 'eng' },
    { index: 3, type: 'Audio', language: 'eng' },
  ]
  const el = [{ language: 'en' }, { language: 'de' }, { language: 'en' }]
  assert.equal(audioTrackPosition(two, 1, el), 1)
  assert.equal(audioTrackPosition(two, 2, el), 0)
  assert.equal(audioTrackPosition(two, 3, el), 2)
  // no languages: file order
  const bare = [{ index: 1, type: 'Audio' }, { index: 2, type: 'Audio' }]
  assert.equal(audioTrackPosition(bare, 2, [{}, {}]), 1)
  assert.equal(audioTrackPosition(streams, 2, [{ language: '' }, { language: '' }]), 1)
  // cannot be trusted: language missing in the element, different count, unknown index
  assert.equal(audioTrackPosition(streams, 2, [{ language: 'fr' }, { language: 'en' }]), -1)
  assert.equal(audioTrackPosition(streams, 2, [{ language: 'it' }]), -1)
  assert.equal(audioTrackPosition(streams, 2, []), -1)
  assert.equal(audioTrackPosition(streams, 2, null), -1)
  assert.equal(audioTrackPosition(streams, 9, webos), -1)
})
