---
type: lesson
id: L-002-04
moduleId: M2
categoryIds:
  - B-002
title:
  en: "Records, maps, and locators"
  fr: null
covers:
  - B-002-009
objectives:
  - "Explain QSL confirmations and useful logbook habits."
  - "Use UTC, bearings, and azimuthal maps in contact planning."
  - "Recognize Maidenhead grid locators and long-path direction."
prerequisites:
  - L-002-01
  - L-007-01
estimatedMinutes: 35
quizIds:
  - QZ-L-002-04-A
status: draft
---
# Records, maps, and locators

Two operators can log the same contact under different local dates. For one it is still evening; for the other, a new day has already started. A shared time standard and clear location notes let them match the contact later.

Maps answer a different operating question: which way should a directional antenna point? Together, records and maps turn a brief exchange into information you can use again.

## Learning objectives

By the end of this lesson, you can:

- explain how QSL cards and web logs confirm contacts;
- choose useful log details without treating a log as a Canadian regulatory requirement;
- recognize a Maidenhead locator as compact location information;
- use a station-centred azimuthal map and an opposite long-path bearing; and
- convert UTC to local time while keeping the date correct.

## Make a contact easy to match

A QSL card is a card that two amateur stations exchange to confirm that they completed a contact. Matching entries in web-based logging systems can confirm a contact too. Either way, the details on both sides must match, so the contact can be told apart from others on the same band.

In Canada, keeping a station log is optional; it is not a regulatory requirement. A log is still useful for awards, memories, matching confirmations, and answering later questions about interference.

Record enough to identify what happened:

- UTC date and time;
- the other station's call sign;
- band or frequency, and mode;
- the signal report and location exchanged; and
- useful station notes, such as a power or antenna change, which can matter when you compare results later.

### In the real world: a log narrows an interference enquiry

A neighbour reports a burst of interference at 0215 UTC. Your log shows the band and mode used at that time, with a note about an antenna change.

That record gives the investigation a starting point. It does not prove that your station caused the problem. Compare the reported time with your actual activity before drawing conclusions.

## Use a compact location label

The Maidenhead locator system divides the world into labelled areas, often called grid squares. Each area has a four- or six-character code; the longer code names a smaller area inside the larger one. The code gives operators a compact, shared way to describe where a station is.

VHF contests use these codes to exchange locations quickly, and weak-signal operators use them too. At VHF and UHF, location matters because terrain and line-of-sight paths can change over short distances.

A locator identifies an area on the map. It is not a signal report, and it is not a compass bearing; you still need a map to turn a location into an antenna direction.

## Take bearings from your own station

A bearing is a compass direction measured clockwise from north, from 0 to 360 degrees. An azimuthal map is drawn around a chosen centre. When your station is that centre, a straight line from the centre to any place shows your bearing to it. A map centred somewhere else gives bearings from that other place, not from your station.

On a globe, the shortest route between two places follows a great circle: a circle around the globe whose centre is the centre of Earth. Radio signals between distant stations tend to follow that circle, and it can be travelled in either direction:

- Short path is the shorter way around the great circle.
- Long path is the longer way around the same circle, starting off in the opposite direction.

So the long-path heading is the reciprocal of the short-path heading: 180 degrees away from it.

If short path gives poor reception, try the long-path heading. Propagation may favour that longer route at the time. The map gives a direction to try, not a promise that either path will work.

### Worked example: aim the other way

Suppose a station-centred map gives a short-path bearing of 65 degrees for a distant contact.

- Given: short-path heading = 65 degrees.
- Find: long-path heading.
- Formula: use the opposite bearing; add 180 degrees, subtracting a full 360-degree turn if needed.
- Substitute: long-path heading = 65 + 180 degrees.
- Answer: long-path heading = 245 degrees.
- Sanity check: the new heading is half a turn from the original, not a small trim of the antenna.

### Faded practice: wrap a bearing around north

Your station-centred map gives a short-path heading of 248 degrees.

- Given: short-path heading = 248 degrees.
- Find: the opposite long-path heading.
- Formula: add 180 degrees, then subtract 360 degrees if the result reaches a full turn.
- Complete: 248 + 180 = ___; ___ - 360 = ___ degrees.
- Sanity check: are the original and new headings half a turn apart?

Work through the wrap before checking.

### Check your work: bearing wrap

248 + 180 = 428; 428 - 360 = 68 degrees. Try 68 degrees for long path. This changes the direction to test, not the available propagation.

### Memory trick: the other way around

- Helps remember: long-path direction relative to short path.
- Trick: reverse the heading by half a circle.
- Limit: opposite headings describe geometry. They do not guarantee a usable radio path.

::figure records-maps-locators
Alt text: A station log beside an azimuthal map centred on the operator, with a grid locator label.
Text equivalent:
- The log column initials mean UTC, call sign, band, mode, report, and grid.
- The azimuthal map shows a short arrow and the opposite long arrow through the centre.
- The clock is labelled UTC and the map has a grid label.
::

## Keep one clock for the contact

UTC means Coordinated Universal Time. Amateur schedules, logs, and contact confirmations use it so that everyone describes the same moment the same way, whatever their time zone. UTC is measured from the reference meridian through Greenwich in the United Kingdom.

Canadian time zones are behind UTC, so they are described as UTC minus an offset. To convert from UTC to local time:

1. Find the offset that applies on that date, including any seasonal clock change.
2. Subtract the offset from the UTC time.
3. If the result goes back past midnight, the local date is the previous day.

In the log, keep the UTC date with the UTC time, even when you also write a local-time reminder. The examples below state their offsets; they are not year-round rules for a named Canadian city.

### Worked example: a schedule in local evening time

A club lists a net at 2245 UTC. Your local time for that date is UTC minus 5 hours.

- Given: UTC = 2245; local offset = minus 5 h.
- Find: local net time.
- Formula: local time = UTC - offset magnitude for this UTC-minus zone.
- Substitute: local time = 2245 - 0500.
- Answer: 1745 on the same date, or 5:45 PM.
- Sanity check: the local clock is behind UTC, so it must read earlier.

### Worked example: crossing into the previous local date

A contact occurs at 0210 UTC on 12 April. The stated local offset is still UTC minus 5 hours.

- Given: UTC date = 12 April; UTC time = 0210; offset = minus 5 h.
- Find: local date and time.
- Formula: subtract the offset, carrying the date back when crossing midnight.
- Substitute: 0210 - 0500 = 2110 on the previous local date.
- Answer: 11 April at 2110, or 9:10 PM locally.
- Sanity check: adding the offset back reaches 0210 on 12 April. The log still records the contact's UTC date as 12 April.

### Faded practice: carry the local date back

An event is at 0325 UTC on 18 June. The stated local offset is UTC minus 4 hours.

- Given: UTC = 0325 on 18 June; offset = minus 4 h.
- Find: local time and date.
- Formula: subtract the offset magnitude; carry the date back if needed.
- Complete: 0325 - 0400 = ___ on ___ June.
- Sanity check: add 4 hours to your local answer. Does it reach the original UTC time and date?

Keep the date beside your answer before checking.

### Check your work: local date

The local reminder is 2325 on 17 June, or 11:25 PM. Adding 4 hours reaches 0325 on 18 June. The UTC log entry keeps 18 June.

### Check time and frequency against a standard

CHU, WWV, and WWVH are standard time and frequency stations. They broadcast accurate time signals on precisely controlled frequencies. Operators use them to set station clocks for careful logging and to check a receiver's frequency readout.

## Try it

Work these out before you reveal each answer. Keep dates beside your times.

1. An event is at 0145 UTC on 20 May. Your stated zone is UTC minus 5 hours. Find the local date and time, including an AM/PM version.

:::answer
The local reminder is 2045 on 19 May, or 8:45 PM. Keep 20 May and 0145 together in the UTC log entry.
:::

2. A map shows a short-path heading of 235 degrees. Find the long-path heading.

:::answer
235 + 180 = 415; 415 - 360 = 55 degrees. The headings point opposite ways.
:::

3. Your contact partner's local date differs from yours. Which record fields should you compare before assuming you logged different contacts?

:::answer
Compare UTC date and time along with call signs, band or frequency, and mode. Local dates alone can differ for the same moment.
:::

## Radio connection

A location label, a bearing, and a time each answer a different question. Together they help you aim an antenna, recognize a contact, and compare conditions later. Clear records also give interference investigations facts rather than guesses.

## Common mistakes

- Treating an optional log as pointless: it still supports confirmations, awards, and investigations.
- Reading a grid locator as an antenna heading: use location information with the right map.
- Taking your bearing from a map centred on another station: use your own centre.
- Adding the offset when converting from UTC to a UTC-minus zone: that zone is behind, so subtract.
- Changing the clock but forgetting the date: check whether the conversion crossed midnight.
- Treating long path as guaranteed: it is another direction to test under current conditions.

## Illustration brief

Alt text: A station log beside an azimuthal map centred on the operator, with a grid locator label.

Description: Draw a notebook page with columns for UTC, call sign, band, mode, report, and grid. Beside it, show a circular azimuthal map centred on the operator's home, with one arrow labelled short path and an opposite arrow labelled long path, 180 degrees apart. Add a small clock labelled UTC and Greenwich.

## Summary

Useful records describe the same contact consistently: who, where, when, and how. UTC removes time-zone ambiguity, while locators and station-centred maps connect location to direction. A log and a map do not prove a cause or guarantee a path, but both give the next operating decision a firmer starting point.
