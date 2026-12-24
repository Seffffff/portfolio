---
title: TuneScope
blurb: A music analysis web app that connects to Spotify and breaks playlists down by BPM, key, energy, and danceability. When the metadata doesn't exist, it analyzes the raw audio itself.
order: 1
stack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'SQLAlchemy', 'librosa', 'Docker']
repo: https://github.com/Seffffff/tunescope
cover: /screenshots/tunescope-table.png
coverAlt: TuneScope's track table, listing songs by Pierce The Veil, Guns N' Roses, Avenged Sevenfold and TOOL with their BPM, key, energy and danceability
# demo: https://tunescope.onrender.com   # uncomment once Render is live
---

## What it is

TuneScope is a self-hosted web app for digging into the audio characteristics of your own
music. You log in with Spotify, pick a playlist, and it ingests every track and surfaces the
numbers behind the music — tempo, musical key, energy, danceability, valence. Think of it as a
lens on *why* a playlist feels the way it does, not just what's on it.

## Why I built it

I play guitar and I write code, and I've wanted a project that lived in both worlds for a long time, which led to me
making TuneScope to automate searching for songs on UltimateGuitar and Spotify. I hope to use it as a launch point 
for other coding/data endeavors that serve as useful tools to musicians! At its initial point, it serves as 
an automation tool for me to find guitar tabs along with their key and tempo, automating an action I do myself 
on a damn near daily basis.

As a guitarist, when I hear a fire guitar lick, I wonder how they played that; and as the former owner of a Lifetime Ultimate Guitar Pro pass, <!-- link to writing about how i lost this --> I've all but pledged allegiance to getting tabs and chords from the site if not just for how used to it I am <!-- i should find  a synonym for how used it it like how assimilated or something like that -->; other than like Youtube and Google, 
UltimateGuitar HAS to be one of my top used sites, my fellow guitarists are prob shaking their heads like "facts" rn.
This is where the automatable annoyance comes in..

## The automatable annoyance

I hear songs that I want to learn and go to UG to search for them, and I seem to always hit this quirk
they have in their search regarding contractions and other special characters..
<figure>
    <img src="/screenshots/tunescope-ug-ss-1.png" alt="Ultimate Guitar search for “I'm Remo Drive” showing “Nothing found”" loading="lazy" />
    <figcaption>Ultimate Guitar search for "I'm Remo Drive" returning no results</figcaption>
</figure>

<figure>
    <img src="/screenshots/tunescope-ug-ss-2.png" alt="Ultimate Guitar search for “Im Remo Drive” listing tabs for I'm My Own Doctor" loading="lazy" />
    <figcaption>The same search without the apostrophe "Im Remo Drive", returning 7 tabs</figcaption>
</figure>

<figure>
    <img src="/screenshots/tunescope-ug-ss-3.png" alt="Ultimate Guitar search for “Dont Ed Sheeran” showing 77 tabs found" loading="lazy" />
    <figcaption>Ultimate Guitar search for "Dont Ed Sheeran" returning 77 tabs</figcaption>
</figure>

<figure>
    <img src="/screenshots/tunescope-ug-ss-4.png" alt="Ultimate Guitar search for “Don't Ed Sheeran” showing 3 mashups" loading="lazy" />
    <figcaption>The same search with the apostrophe, "Don't Ed Sheeran", returning 3 unrelated mashups</figcaption>
</figure>


## Where TuneScope comes in

So UltimateGuitar has a minor search flaw, but an annoyance that's been there since I was in middle school (I'm 30). To attune (pun intended) to this, TuneScope's search algorithm normalizes track titles — stripping feature credits, remaster tags, etc. and manually builds a working Ultimate Guitar link for every song in your playlist. One click opens UltimateGuitar in a new tab, ready for you to pick what version of the chords or tabs for the song you want, plus the tempo and key data ready for you 😎
<figure>
    <img src="/screenshots/tunescope-ug-ss-buttons.png" alt="TuneScope track rows, each with a UG button and a Spotify button" loading="lazy" />
    <figcaption>Buttons linking to UltimateGuitar</figcaption>
</figure>

<figure>
    <img src="/screenshots/tunescope-ug-ss-searchd.png" alt="Ultimate Guitar results for Guns N' Roses Shackler's Revenge, 10 tabs found" loading="lazy" />
    <figcaption>The generated Ultimate Guitar link resolving correctly for Guns N' Roses "Shackler's Revenge"</figcaption>
</figure>

<!-- [Here I want to add a short snippet insert about how "Shackler's" doesn't match, but still appears. This was changed and didn't work this way before, add a note about this on the saved doc i havbe on the writing for this sarfh i menationed above.] -->

The analysis side of things came from my current effort into learning music theory. I've been a musician for 20+ years,
but never learned music theory in depth. <!-- I will have thoughts on how that shapes a musician here (link another future wirting on how not knowing music theory shaopes muscisians) --> As I've been getting deeper into theory, knowing the key and tempo of a song off the bat has been
a gamechanger in many ways. It's nice to know what keys playlists gravitate towards and how tempos and energies correlate.

Mostly though, I wanted a foundation to build a tool for musicians. This is the convenient automation of something I thought would be useful to me, but it's also a base I can keep building on: riff repeaters for looping a section, slowing a passage down, markers for solos, a metronome, an on-screen keyboard to play along with. None of that exists yet, but TuneScope serves as a starting point for me to build on top of over the years and see what I can get rolling ⋅ᴗ⋅

## How it works

The app is a pipeline: Spotify data comes in, gets normalized into clean domain objects, and
lands in Postgres, with caching and local audio analysis filling the gaps.

Each layer has one job:

- **Ingestion** handles the messy outside world — Spotify API calls, retry and rate-limit logic, the YouTube fallback
- **Transformation** handles data sanitization: raw payloads in, normalized objects out
- **Storage** holds the models and strategies for upserts <!-- writing on userption -->
- **Cache** is a Redis-backed cache-aside layer with TTLs
- **API** is the exposed FastAPI endpoint

## What's next

An album view showing all analyses for a record <!-- a la coverflow, link to a writing on coverflow and maybe from there link to another wiritng on the deprecated apple fdeatures i miss -->, a live deployment, and a
coverflow-style way to flip through playlists and albums. Further out: per-song guitar tuning listing/detection, and a
full-screen visual guide tied to Spotify's Web Playback API in real time.
