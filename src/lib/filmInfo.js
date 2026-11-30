// Text of the info panel shown under a row of films when one is focused (pure, tested in test/filmInfo.test.mjs).
// film: an item from mapFilm() in jellyfin.js.

// 116 -> '1 h 56 min', 45 -> '45 min'.
export function formatMinutes(minutes) {
  if (!minutes || minutes <= 0) return ''
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (!h) return `${m} min`
  return m ? `${h} h ${m} min` : `${h} h`
}

// The font has no star glyph, so the community rating is written out: 8.2 -> 'Voto 8,2'.
export function formatVote(vote) {
  if (typeof vote !== 'number') return ''
  return `Voto ${vote.toFixed(1).replace('.', ',')}`
}

export function filmInfo(film) {
  if (!film) return { title: '', meta: '', cast: '', overview: '' }
  const meta = [
    film.year ? String(film.year) : '',
    formatMinutes(film.minutes),
    film.rating || '',
    formatVote(film.communityRating),
    (film.genres || []).slice(0, 3).join(', '),
  ].filter(Boolean).join('  ·  ')
  return {
    title: film.name || '',
    meta,
    cast: film.cast && film.cast.length ? `Con: ${film.cast.join(', ')}` : '',
    overview: film.overview || '',
  }
}
