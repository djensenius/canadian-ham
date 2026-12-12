---
type: lesson
id: L-007-03
moduleId: M7
categoryIds:
  - B-007
title:
  en: "VHF, UHF, and unusual propagation modes"
  fr: null
covers:
  - B-007-007
  - B-007-008
objectives:
  - "Explain sporadic E and tropospheric effects on VHF/UHF."
  - "Recognize scatter and ducting clues."
  - "Choose operating expectations for weak or distorted signals."
prerequisites:
  - L-007-02
estimatedMinutes: 35
quizIds:
  - QZ-L-007-03-A
status: draft
---
# VHF, UHF, and unusual propagation modes

VHF and UHF are usually local, but "usually" does not mean always. This lesson starts with ordinary line-of-sight range. It then works upward: weather in the lower atmosphere can bend or scatter signals, dense patches at E-region height can open six metres, and aurora and meteor trails can create brief or distorted paths.

These unusual modes are exciting because they break the everyday range rules. They are not dependable replacements for ordinary coverage.

## Learning objectives

By the end of this lesson, you can:

- estimate ordinary VHF/UHF range from antenna height, and state the limits of that estimate;
- explain tropospheric bending, ducting, and scatter on VHF/UHF;
- describe sporadic E and why six metres is the classic amateur band for it;
- recognize auroral propagation and why CW often survives distortion better than voice FM;
- explain how meteor scatter produces short VHF opportunities; and
- distinguish weak scatter from ordinary ground-wave, sky-wave, or line-of-sight paths.

## Ordinary VHF range starts with height

Most VHF and UHF contacts begin with line of sight and the radio horizon. Antenna height, terrain, buildings, trees, and receiver sensitivity all matter. The ionosphere does not normally return these frequencies, so more transmitter power cannot make a blocked path bend around the Earth the way HF sky wave does.

Normal tropospheric refraction, gentle bending in the lower atmosphere, extends the radio horizon a little beyond the visible horizon. This is an everyday lower-atmosphere effect, not ionospheric skip.

### In the real world: handheld to repeater range

A practical radio-horizon estimate is:

radio horizon in km = 4.12 x square root of antenna height in metres

This is a planning estimate, not an ISED exam formula. It assumes smooth Earth with no hills or buildings, and normal tropospheric bending. That normal bending is already built into the 4.12. Each antenna has its own horizon. On this model, two stations have a clear direct path when the sum of their two horizons is at least the distance between them. A clear path is needed, but it does not guarantee a contact. The signal must still arrive strong enough for the receiver to use, so transmitter power, antenna gain, feed-line loss, receiver sensitivity, and noise still decide the result.

- Given: handheld antenna height = 1.8 m; repeater antenna height = 100 m.
- Find: combined horizon estimate.
- Formula: path estimate = handheld horizon + repeater horizon; each horizon = 4.12 x square root of antenna height in metres.
- Substitute: path estimate = 4.12 x 1.34 + 4.12 x 10.
- Answer: path estimate = 5.5 km + 41.2 km = 46.7 km.
- Sanity check: the tall repeater site does most of the work, and terrain can still shorten the path.

Notice the square root. A horizon grows more slowly than the antenna height, so each extra metre of mast adds a little less range than the metre before it. Raising a very low antenna gives the biggest gain for each metre added.

This explains why an FM repeater on a hill can cover much more area than two handhelds in streets. It also explains why a better antenna location often helps more than a small power increase.

### Faded practice: finish a combined radio horizon

Use the practical horizon model, not a terrain guarantee.

- Given: antenna heights = 4 m and 81 m; their square roots = 2 and 9.
- Find: combined horizon estimate.
- Formula: combined distance ≈ 4.12 x √h1 + 4.12 x √h2, with heights in metres and distance in kilometres.
- Complete: distance ≈ 4.12 x ___ + 4.12 x ___ = ___ km.
- Sanity check: Do both antenna heights contribute, and can terrain still shorten the path?

Fill the gaps before checking below.

### Check your work: finish a combined radio horizon

Distance ≈ 8.24 + 37.08 = 45.32 km. Buildings, terrain, clutter, and actual propagation can change coverage. The model is a practical estimate, not an ISED exam formula.

### Misconception: VHF range is only about watts

- Mistaken idea: doubling power makes a VHF handheld cover far beyond the horizon.
- Correction: power can improve a marginal path, but height and blockage usually set the first range limit.

## Tropospheric bending, ducting, and scatter

The troposphere is the lower atmosphere where weather happens. Its normal bending is what pushes the radio horizon past the visible horizon. When that bending keeps part of a VHF or UHF wave close to the Earth so it reaches farther than straight-line travel would, operators call it a tropospheric wave. That is different from ground wave, which travels along the surface and is affected by the surface itself.

Normal tropospheric propagation still has a limit, and two different distances describe it. The horizon estimate above gives the direct path: two 100 m towers have a combined horizon of only about 82 km. The signal does not stop sharply at the horizon. Some energy bends over the Earth's edge, and some is scattered by the lower atmosphere, as described below. That energy weakens quickly with distance. Well-sited stations with high, directional antennas, sensitive receivers, and weak-signal modes can still use it for contacts several hundred kilometres long, with no unusual weather.

The exam gives about 800 km as the outer edge of ordinary VHF tropospheric paths. That is not a horizon distance. By the horizon formula, an 800 km direct path would need two antennas each roughly 9 400 m high. Treat 800 km as an exam approximation for the best-equipped weak-signal stations, not a daily promise; ordinary handheld or mobile FM range is far shorter. A VHF path well beyond about 800 km is a clue that an enhancement is at work, such as tropospheric ducting, sporadic E, aurora, or meteor scatter.

Sometimes the weather bends VHF and UHF signals much more than usual. Normally the air gets cooler with height. In a temperature inversion, a layer of warmer air sits on top of cooler air. The sharp change at that boundary can form a duct. A duct traps part of the wave and guides it along, so it travels much farther than expected.

Tropospheric scatter is different from ducting. It does not need a special weather layer. Small, ever-present variations in the density and water-vapour content of the lower atmosphere redirect a small amount of energy beyond the radio horizon. Scattering sends small pieces of a wave in many directions instead of bending the whole wave smoothly, so tropospheric-scatter signals are weak.

Accessible text formula: ordinary VHF range starts with antenna height and radio horizon. Weak tropospheric scatter is always present and adds a little range beyond the horizon. Enhanced tropospheric propagation, meaning stronger bending or ducting, adds much more when the weather helps.

### In the real world: lake-path ducting

After a calm evening, cool air settles over a large lake while warmer air sits above it. A coastal station suddenly hears distant VHF repeaters across the water.

The path follows the weather boundary for a while. The opening may vanish when wind mixes the layers.

## Sporadic E and six metres

Sporadic E is a patchy, dense ionization condition at E-region height. It can refract signals that normally would not return from that region. The six-metre band is famous for this.

On an ordinary day, six metres behaves much like a local VHF band. During a sporadic-E opening, it can produce contacts far outside normal line-of-sight range.

The word sporadic matters. These openings can appear quickly, cover a surprising area, and disappear just as quickly. Six metres is about 50 MHz (300 / 6 = 50), low enough in VHF for a dense patch to return it. Operators watch beacons, calling frequencies, and spotting reports so they notice an opening while it lasts.

### In the real world: a sudden six-metre map

A station hears no distant signals on six metres at lunch. Later in the afternoon, several stations from one region appear with strong but changing signals.

The local VHF repeater coverage has not changed. A good working explanation is a sporadic-E patch affecting six metres, not a permanent improvement in the station antenna.

## Aurora, meteor scatter, and distorted signals

Auroral propagation uses the disturbed, moving ionization of an aurora, which forms at about E-region height toward the poles. In the northern hemisphere, operators aim antennas north to use it. Canada sits close to the northern auroral zone, so these openings are a real possibility here. The returned signal can sound raspy or fluttery because the aurora is moving and irregular.

CW is often more readable than analog voice through auroral distortion because it is narrow and uses a simple on-off tone. Wide, natural speech is harder to understand when the path adds rapid flutter.

Meteor scatter uses the brief trails of ionized gas that meteors leave as they burn up high in the atmosphere. A VHF signal can reflect or scatter from a trail in a short burst, often only seconds long or less. The mode works best from about 30 MHz to 100 MHz, which puts six metres right in the useful range. Below about 30 MHz, ordinary ionospheric paths usually dominate. Above about 100 MHz, trails return less energy and the bursts are shorter, so meteor scatter on two metres is possible but harder.

::figure vhf-unusual-propagation-modes
Alt text: Four mini-panels showing sporadic E, tropospheric ducting, auroral scatter, and meteor scatter paths.
Text equivalent:
- Sporadic E panel: a six-metre path returns from a patchy E-region cloud.
- Ducting panel: a VHF path is trapped between paired weather layers over water.
- Aurora panel: a small beam points north toward a wavy auroral curtain, with a raspy signal label.
- Meteor panel: a burst path touches a short meteor trail between the stations.
::

HF has a weak scatter mode of its own. Near the MUF, the main sky-wave return is marginal and the skip zone can be wide, so weak scattered energy becomes noticeable there. Only a small part of the transmitted energy is redirected toward the receiver, so the signal is weak. It also arrives over several paths at once, which smears it and makes it sound distorted.

### In the real world: choosing the mode for a rough auroral path

A VHF operator hears signals from the north with a harsh, buzzing tone. FM voice is difficult to understand, but short Morse characters can still be copied.

The operator switches to a mode and message style that tolerate distortion instead of assuming the receiver has failed.

## Recognizing the clues

Use the band and the symptom together:

- Six metres with sudden distant stations: suspect sporadic E, meteor scatter, or aurora depending on timing and direction.
- Two metres or higher with distant coastal or flatland paths during stable weather: suspect tropospheric enhancement or ducting.
- Weak, distorted HF from a normally skipped-over area: suspect scatter near the usable-frequency limit.
- Very brief VHF bursts: suspect meteor scatter, especially during known shower periods.
- Raspy VHF signals from a northern direction: suspect auroral propagation in northern-hemisphere operating.

Do not turn these clues into guarantees. The same station may need a higher antenna for ordinary range, a different band for an HF path, or patience for the next opening.

## Try it

Try these before reading the feedback below.

1. A six-metre opening vanishes after twenty minutes. Which operating habits fit?

:::answer
Keep exchanges short, log quickly, and monitor beacons; the patch can move or fade.
:::

2. A long two-metre contact occurs over water during a calm evening. What evidence should be recorded before treating it as everyday range?

:::answer
Note weather layering, antenna direction and heights, time, and distance to test for enhanced lower-atmosphere conditions.
:::

3. Raspy VHF signals arrive from the north during short call-sign and grid exchanges. What operating style fits?

:::answer
Use a narrow, simple mode and short messages that tolerate flutter and distortion.
:::

4. A marginal HF path alternates intelligible peaks with smeared audio. What should be logged before blaming the radio?

:::answer
Record frequency, time, strength, and distortion pattern to compare mixed propagation with later openings.
:::

5. Why might a meteor-shower schedule use fast digital bursts instead of long voice transmissions?

:::answer
Ionized trails last briefly. Short structured messages can fit into the brief reflection windows.
:::

## Radio connection

Unusual propagation rewards listening. Keep a memory channel or a second receiver on beacons, note weather patterns, and compare what you hear with the direction of your antenna. When an opening starts, use concise exchanges and suitable modes; the path may be short-lived.

For station planning, do not rely on unusual modes for routine safety coverage. Use them as learning opportunities while ordinary communication plans depend on repeaters, line-of-sight paths, HF nets, or other dependable systems.

## Common mistakes

- Assuming every distant VHF signal is ionospheric skip.
- Treating sporadic E as predictable daily coverage.
- Confusing tropospheric ducting with meteor scatter just because both can extend VHF range.
- Expecting wideband FM voice to sound clean on an auroral path.
- Forgetting that scatter signals are often weak because only a small portion of energy reaches the receiver.

## Illustration brief

Alt text: Four mini-panels showing sporadic E, tropospheric ducting, auroral scatter, and meteor scatter paths.

Description: Draw four labelled sketches on a single page. Panel A shows a six-metre ray bending from a small E-region patch. Panel B shows a VHF ray trapped between a pair of lower-atmosphere layers over water. Panel C shows a directional antenna aimed north at a shimmering auroral curtain. Panel D shows a short meteor trail with a burst path between a station pair. Use small notes for "patchy," "weather layer," "distorted," and "brief burst."

## Summary

- Ordinary VHF and UHF range starts with antenna height, radio horizon, and clear paths.
- The 4.12 x square root of height estimate assumes smooth Earth and normal bending; terrain and buildings can shorten real coverage.
- Tropospheric bending slightly extends VHF/UHF range; a tropospheric wave is kept near the surface by lower-atmosphere bending, not by surface-following ground-wave action.
- The direct path ends at the radio horizon. Weak beyond-horizon energy lets the best-equipped stations reach farther, and the exam rounds that ordinary tropospheric limit to about 800 km; a much longer VHF path points to an enhancement such as ducting, sporadic E, aurora, or meteor scatter.
- Tropospheric scatter redirects a small amount of VHF/UHF energy beyond the normal horizon.
- Sporadic E is patchy E-region ionization and is especially important on six metres.
- Auroral propagation is often distorted; CW is usually more readable than analog voice FM.
- Meteor scatter uses brief ionized trails and is most useful from about 30 MHz to 100 MHz, where trails can scatter VHF wavelengths for short bursts.
- Scattering redirects parts of a wave in many directions, so received signals are often weak or smeared.
- Unusual modes are opportunities, not guaranteed everyday coverage.
