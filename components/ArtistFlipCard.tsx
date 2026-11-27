'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { workByArtist, type Artist } from '@/lib/data'
import s from './ArtistFlipCard.module.css'

function pad(n: number) { return String(n).padStart(2, '0') }

function InstagramIcon() {
  return (
    <span style={{ position: 'relative', display: 'inline-block', width: 18, height: 18, border: '1.6px solid currentColor', borderRadius: 5, flex: '0 0 auto' }}>
      <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 8, height: 8, border: '1.6px solid currentColor', borderRadius: '50%' }} />
      <span style={{ position: 'absolute', top: 2.5, right: 2.5, width: 2.4, height: 2.4, borderRadius: '50%', background: 'currentColor' }} />
    </span>
  )
}

export default function ArtistFlipCard({ artist, index }: { artist: Artist; index: number }) {
  const igUrl = `https://www.instagram.com/${artist.handle.replace('@', '')}/`
  const work = workByArtist(artist).slice(0, 4)
  const [flipped, setFlipped] = useState(false)

  // Slowly cycle through photos of the artist when more than one is provided.
  const photos = [artist.img, ...(artist.altImgs ?? [])].filter(Boolean)
  const [photoIdx, setPhotoIdx] = useState(0)
  useEffect(() => {
    if (photos.length < 2) return
    const id = setInterval(() => setPhotoIdx(i => (i + 1) % photos.length), 5000)
    return () => clearInterval(id)
  }, [photos.length])

  return (
    <div className={s.container}>
      <div className={`${s.card} ${flipped ? s.flipped : ''}`}>
        {/* Front */}
        <Link href={`/artists/${artist.slug}`} className={s.front} style={{ textDecoration: 'none' }}>
          {photos.length === 0 && (
            <span style={{ position: 'absolute', inset: 0, backgroundColor: '#141413', backgroundImage: 'repeating-linear-gradient(135deg,rgba(236,232,225,0.045) 0 1px,transparent 1px 18px)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-space-mono), monospace', fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#56524B' }}>Photo coming soon</span>
          )}
          {photos.map((src, i) => (
            <Image key={src} src={src} alt={i === 0 ? artist.name : ''} fill className={`${s.img} ${i === photoIdx ? s.imgActive : ''}`} sizes="(max-width:768px) 50vw, 25vw" priority={i === 0 && index < 4} />
          ))}
          {artist.booksClosed && (
            <span style={{ position: 'absolute', left: 44, right: 12, top: 10, zIndex: 2, background: 'rgba(10,10,10,0.82)', border: '1px solid rgba(236,232,225,0.25)', borderRadius: 6, padding: '8px 10px', fontFamily: 'var(--font-space-mono), monospace', fontSize: 10.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#ECE8E1', textAlign: 'center', lineHeight: 1.4 }}>
              Books closed · {artist.booksClosed}
            </span>
          )}
          <span style={{ position: 'absolute', top: 13, left: 15, fontFamily: 'var(--font-space-mono), monospace', fontSize: 11, letterSpacing: '0.1em', color: '#ECE8E1', mixBlendMode: 'difference' }}>{pad(index + 1)}</span>
          <span
            role="button"
            tabIndex={0}
            className={s.flipBtn}
            aria-label={`Show ${artist.first}'s Instagram and recent work`}
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setFlipped(true) }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); setFlipped(true) }
            }}
          >
            <span className={s.flipHintDesktop}>Hover ↻</span>
            <span className={s.flipHintMobile}>Tap ↻</span>
          </span>
        </Link>

        {/* Back */}
        <div className={s.back}>
          <button
            type="button"
            className={s.unflipBtn}
            aria-label={`Back to ${artist.first}'s photo`}
            onClick={() => setFlipped(false)}
          >
            ✕
          </button>
          <div>
            <div style={{ fontFamily: 'var(--font-space-mono), monospace', fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#7d7970', marginBottom: 10 }}>Recent work</div>
            <Link href={`/artists/${artist.slug}`} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, cursor: 'pointer', textDecoration: 'none' }}>
              {work.length > 0
                ? work.map(img => (
                    <div key={img.src} style={{ position: 'relative', aspectRatio: '1', backgroundColor: '#1b1b1a', borderRadius: 6, overflow: 'hidden' }}>
                      <Image src={img.src} alt={img.alt} fill style={{ objectFit: 'cover' }} sizes="120px" />
                    </div>
                  ))
                : [1, 2, 3, 4].map(n => (
                    <div key={n} style={{ aspectRatio: '1', backgroundColor: '#1b1b1a', backgroundImage: 'repeating-linear-gradient(135deg,rgba(236,232,225,0.05) 0 1px,transparent 1px 12px)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 6, overflow: 'hidden', fontFamily: 'var(--font-space-mono), monospace', fontSize: 8.5, letterSpacing: '0.1em', color: '#56524B' }}>
                      {artist.short} {pad(n)}
                    </div>
                  ))}
            </Link>
          </div>
          <div>
            {artist.handle && <a href={igUrl} target="_blank" rel="noopener" className={s.igLink} style={{ display: 'flex', alignItems: 'center', gap: 9, textDecoration: 'none', color: '#ECE8E1', padding: '10px 0', borderTop: '1px solid rgba(236,232,225,0.14)' }}>
              <InstagramIcon />
              <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
                <span style={{ fontFamily: 'var(--font-archivo), sans-serif', fontWeight: 700, fontSize: 13 }}>{artist.handle}</span>
                <span style={{ fontFamily: 'var(--font-space-mono), monospace', fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#9d988e' }}>View on Instagram</span>
              </span>
            </a>}
            {artist.booking && !artist.booksClosed && (
              <a href={artist.booking} target="_blank" rel="noopener" className={s.bookBtn} style={{ width: '100%', marginTop: 8, border: '1px solid rgba(236,232,225,0.4)', color: '#ECE8E1', fontFamily: 'var(--font-space-mono), monospace', fontSize: 10.5, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '10px 0', display: 'block', textAlign: 'center', textDecoration: 'none', borderRadius: 4 }}>
                Book with {artist.first} →
              </a>
            )}
            <Link href={`/artists/${artist.slug}`} className={s.viewBtn} style={{ width: '100%', marginTop: 8, background: '#ECE8E1', color: '#0A0A0A', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-space-mono), monospace', fontSize: 10.5, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '11px 0', display: 'block', textAlign: 'center', textDecoration: 'none' }}>
              View profile →
            </Link>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 16 }}>
        <div style={{ fontFamily: 'var(--font-archivo), sans-serif', fontWeight: 700, fontSize: 22, letterSpacing: '0.01em', color: '#ECE8E1' }}>{artist.name}</div>
        <div style={{ fontFamily: 'var(--font-space-mono), monospace', fontSize: 11.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#9d988e', marginTop: 7 }}>{artist.tag}</div>
      </div>
    </div>
  )
}
