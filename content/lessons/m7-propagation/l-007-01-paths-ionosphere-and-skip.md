---
type: lesson
id: L-007-01
moduleId: M7
categoryIds:
  - B-007
title:
  en: "Wave paths, ionosphere, and skip"
  fr: null
covers:
  - B-007-001
  - B-007-002
  - B-007-003
objectives:
  - "Compare ground wave, sky wave, line-of-sight, and NVIS paths."
  - "Name ionospheric regions and what creates ionization."
  - "Explain skip distance, skip zone, and hop length."
prerequisites:
  - L-006-03
estimatedMinutes: 40
quizIds:
  - QZ-L-007-01-A
status: draft
---
# Wave paths, ionosphere, and skip

Radio waves do not all travel the same way. A signal between nearby handhelds travels almost straight from antenna to antenna. A signal on a lower HF band may hug the ground for a while. Part of it may also head upward, bend back from a charged layer high in the atmosphere, and land far away.

Propagation means the way a radio wave travels. Knowing the likely path does not guarantee a contact. It helps you choose a band, an antenna angle, a time of day, and a backup plan.

## Learning objectives

By the end of this lesson, you can:

- compare direct, ground-wave, sky-wave, and NVIS paths;
- describe how sunlight creates ionized regions above the lower atmosphere;
- arrange the D, E, F1, and F2 regions from lower to higher altitude;
- explain skip distance, skip zone, and hop length in plain language;
- predict how antenna angle and ionosphere height change the first return point; and
- use the 300 / f rule to connect a band name with its approximate frequency.

## The main radio paths

This lesson uses four paths. Each one suits a different distance and a different part of the radio spectrum.

Line-of-sight communication is the simplest path. One antenna has a clear enough view of the other for the wave to travel through the lower atmosphere. VHF and UHF stations use this path most of the time.

The radio horizon is the farthest point a direct signal can reach before the Earth's curve gets in the way. It sits a little beyond the horizon your eyes can see. The reason is ordinary, gentle bending in the troposphere, the lower atmosphere where weather happens.

A ground wave is the part of a signal that travels along the Earth's surface and is affected by it. Ground wave works best at low frequencies, so the lowest amateur bands get the most from it. It also carries farther over good ground or salt water than over dry, rocky land.

A sky wave, also called an ionospheric wave, goes upward and is bent back toward Earth by the ionosphere. The ionosphere is a region of the upper atmosphere that contains charged particles, and those particles affect radio waves. It is not a hard mirror. It bends the wave gradually, a process called refraction. Exams and operators still often say the ionosphere "reflects" a sky wave as shorthand for the returned path.

On lower HF in daytime, ground wave does much of the regional work. A low part of the ionosphere called the D region (explained in the next section) absorbs much of the energy these bands send upward. Ground wave still carries many daytime contacts out to roughly 200 km when the ground and antennas cooperate.

Near vertical incidence sky wave, or NVIS, is a special sky-wave path. A low horizontal HF antenna sends most of its signal almost straight up. The ionosphere bends it back down over a regional area around the station, filling in the gaps that terrain leaves. That makes NVIS useful in hilly or forested country.

NVIS works only when the frequency is low enough. The highest frequency the ionosphere can return from a signal sent straight up is called the critical frequency. A straight-up signal above it passes through the ionosphere and is lost to space. NVIS signals leave at steep angles rather than exactly straight up, so a layer can sometimes return them a little above the critical frequency, but there is little margin. The dependable planning rule is to choose a lower HF band below the critical frequency. The critical frequency changes with the Sun and the time of day; the next lesson shows how.

### In the real world: valley, ridge, and town

A volunteer group needs links between a valley shelter, a ridge control point, and a town hall. A station on the ridge can hear both other sites on VHF, but the valley and the town cannot hear each other directly.

The planners pass local traffic on VHF through the ridge station. They add an HF NVIS circuit as a regional backup, staffed by operators qualified for HF bands. The two paths solve different problems, and the backup still depends on the band being open that day.

### In the real world: choosing a path before adding power

A club tries to link two low sites across town. Handheld VHF fails because buildings and a ridge block the direct path. A repeater site, a relay station, or a regional HF path may solve the problem better than extra handheld power.

## The ionosphere in layers

The ionosphere forms when solar radiation removes electrons from atoms and molecules in the upper atmosphere. Ultraviolet radiation is especially important. The freed electrons are what bend radio waves. The ionized region changes with sunlight, season, solar activity, and time of day.

Daily ionization is usually strongest around midday. It is often weakest shortly before sunrise because the night gives charged particles time to recombine.

The usual beginner picture has these regions, from lower to higher:

- D region: lowest, mainly a daylight absorber on lower HF;
- E region: above D; it returns some signals and is where the patchy sporadic-E openings of L-007-03 form;
- F region: above E, the main long-distance HF region; and
- F1 and F2: daytime parts of F, with F2 higher and important for the longest paths.

At night the lower regions weaken quickly, and daytime F1 and F2 merge toward one F region. A lower HF signal often works better after dark because it loses less energy in the D region before reaching a higher region.

### Memory trick: D, E, F climb upward

- Helps remember: D is lowest, then E, then F.
- Trick: read the letters in alphabet order as you climb away from Earth.
- Limit: the trick gives the order only. It does not tell you which band will work today.

### Memory trick: D is for daytime damping

- Helps remember: the D region often absorbs lower-frequency HF in daylight.
- Trick: D can stand for daytime and damping.
- Limit: the D region is not the useful long-distance return layer.

### In the real world: reading a layer sketch

Imagine a side-view drawing with the ground at the bottom and four labels above it: D, E, F1, and F2. A lower HF signal must pass through D before reaching F. In daylight, that lower layer can remove a lot of energy.

A high-angle NVIS signal on a frequency below the critical frequency may return close to the transmitter. A low-angle signal aimed at distant stations, often called DX, from the same site may return much farther away.

## Reflection, refraction, diffraction, and scattering

These four words sound alike, but they describe different effects. You will meet all four in this module.

| Word | Plain meaning | Propagation use |
|---|---|---|
| Reflection | A wave changes direction at a boundary | Part of a sky wave can leave the ground and head upward again for another hop |
| Refraction | A wave bends gradually while travelling through a changing medium | The ionosphere returns many sky-wave paths by gradual bending |
| Diffraction | A wave bends around an edge or obstacle | Lower-frequency ground waves can follow terrain better than higher-frequency waves |
| Scattering | Small pieces of a wave are redirected in many directions | Weak scatter can be heard from places that are not on the main returned path |

## Skip distance and skip zone

The figure below puts the paths and layers together. Follow the low-angle sky wave: it climbs to the F region and lands far from the transmitter. Neither path covers the stretch in between, where the ground wave has died out but the sky wave has not yet come down.

::figure propagation-paths-skip-zone
Alt text: Side-view Earth diagram showing VHF direct, ground wave, NVIS, and low-angle sky-wave paths through labelled D, E, F1, and F2 regions.
Text equivalent:
- The ionosphere labels climb upward as D, E, F1, and F2.
- A VHF direct path runs between two hilltops.
- A ground-wave path follows the Earth and fades after a short distance.
- A steep NVIS path rises to the F-region area and returns nearby.
- A lower-angle sky-wave path rises to the F-region area and returns much farther away; a skip-zone bracket is shown for that low-angle path.
::

Skip distance is the distance from the transmitter to the closest point where a returning sky wave lands on a chosen path. The skip zone is the gap between the point where useful ground-wave coverage fades out and that first sky-wave landing point. A station inside the skip zone may hear nothing, even though stations nearer and farther away hear the signal well.

A hop is a single trip up to the ionosphere and back down. Hop length is the ground distance that trip covers. When the wave lands, the Earth's surface can reflect some of its energy upward again for another hop. Long HF contacts often use several hops.

Each hop has a normal maximum length. For a return from the E region it is about 2 000 km. For a return from the higher F2 region it is about 4 000 km. The higher the returning region, the longer a single hop can be. A longer route needs more hops, or a different time or band.

Two geometry rules decide where the first hop lands. Each rule holds the other factor fixed:

- For the same launch angle, a higher refracting region puts the first return point farther away.
- For the same layer height, a lower antenna launch angle puts the first return point farther away.

Accessible text formula: lower launch angle plus similar layer height means longer skip distance. Higher launch angle plus similar layer height means shorter skip distance. This is geometry, not a power rule.

### Worked example: comparing hop scales

A field station needs to report expected coverage to a served agency. A route is about 9 000 km.

- Given: route distance = 9 000 km; F2 single-hop planning scale = about 4 000 km.
- Find: how many F2 hops the route needs on paper.
- Formula: the hops together must cover the route distance.
- Substitute: a single hop covers about 4 000 km; two hops cover about 8 000 km, which is still less than 9 000 km; a third hop carries the total past 9 000 km.
- Answer: plan for at least three F2 hops, if HF conditions support the route.
- Sanity check: extra hops add surface returns and loss, so conditions and antennas still matter.

For a mid-distance check-in area, an E-region return has a shorter single-hop planning scale, up to about 2 000 km in good conditions. The actual opening still depends on frequency, time, and ionization.

### Faded practice: finish a hop-scale comparison

Compare distance scales on paper before considering whether the path is open.

- Given: route = 7 200 km; F2 single-hop scale ≈ 4 000 km.
- Find: whether a single hop or a pair has enough planning distance.
- Formula: compare route length with the sum of the hop scales.
- Complete: a single F2 scale covers 4 000 km; a pair covers ___ + ___ = ___ km, so the route needs at least ___ hops on this simple plan.
- Sanity check: Does enough distance on paper prove that usable propagation exists?

Fill the gaps before checking below.

### Check your work: finish a hop-scale comparison

A pair covers about 8 000 km, so the simple plan needs at least two hops. Real ionization, angles, surface returns, and losses still decide whether signals arrive.

### Misconception: more power fills the skip zone

- Mistaken idea: raising transmitter power will fill every gap between ground wave and the first sky-wave return.
- Correction: a skip zone is mainly a path-geometry problem. A different band, time, relay, or antenna angle is often more useful.

## Band names and quick frequency estimates

Amateur band names often use an approximate wavelength in metres. The ISED exam reference sheet gives wavelength in metres = 300 / frequency in MHz, and frequency in MHz = 300 / wavelength in metres. The name is only approximate: the rule gives 15 MHz for a 20 m wavelength, but the amateur band is near 14 MHz. Use the real band frequencies, not the rounded name, for any calculation such as a harmonic check.

In Canada, a Basic qualification alone gives access to the amateur bands above 30 MHz. The HF bands below 30 MHz also need a Basic mark of 80 % or more, or a Morse or Advanced qualification. Keep that in mind when a propagation plan calls for an HF band.

### HF and shortwave references

Use this table as a compact reference, not as a full band-plan chart.

| Name | Quick frequency reference | Why it matters here |
|---|---|---|
| 160 m | About 1.8 MHz to 2.0 MHz | Lowest-frequency amateur band in this group, with the best ground-wave reach |
| 80 m | About 3.5 MHz to 4.0 MHz | Lower HF, strongly affected by daytime D-region absorption |
| 40 m | About 7 MHz | Below the 31 m shortwave broadcast band |
| 31 m broadcast | About 9.7 MHz by 300 / 31 | Shortwave broadcast band between the 40 m and 30 m amateur bands; receive-only context for amateurs |
| 30 m | About 10.1 MHz | Above the 31 m broadcast band |
| 20 m | About 14 MHz | A daylight HF planning anchor |
| 17 m | 18.068 MHz to 18.168 MHz | Useful when comparing a forecast window with real amateur bands |
| 15 m | About 21 MHz | Upper-HF band that opens more readily near solar maximum |
| 12 m | 24.890 MHz to 24.990 MHz | Another upper-HF band that can open during higher solar activity |
| 10 m | About 28 MHz | High-HF band often checked with same-band beacons |

### VHF and UHF references

| Name | Quick frequency reference | Why it matters here |
|---|---|---|
| 6 m | 50 MHz to 54 MHz | Classic amateur band for sporadic E |
| 2 m | 144 MHz to 148 MHz | Common VHF local and repeater band |
| 70 cm | 430 MHz to 450 MHz | Common UHF local and repeater band |

### Faded practice: finish a rough wave-label estimate

Use a hypothetical wavelength label to practise the shortcut, not to select a transmit frequency.

- Given: wavelength = 54 m.
- Find: approximate frequency in megahertz.
- Formula: f(MHz) = 300 / wavelength(m).
- Complete: f ≈ 300 / ___ ≈ ___ MHz.
- Sanity check: Is a larger wavelength label associated with a lower frequency?

Fill the gaps before checking below.

### Check your work: finish a rough wave-label estimate

f ≈ 5.56 MHz. Real amateur band names are rounded labels; look up actual band frequencies and privileges before operating.

## Try it

Try these before reading the feedback below.

1. A VHF antenna moves from a low parking lot to a clear mast. The same radios now cover more of town. Explain the planning lesson.

:::answer
Height and a clearer path improve ordinary radio-horizon coverage; the radios did not make the ionosphere return VHF.
:::

2. An HF net needs regional coverage over rough terrain rather than an overseas contact. What antenna-angle tradeoff fits?

:::answer
Favour higher-angle radiation when frequency and ionospheric conditions support a closer regional return.
:::

3. A layer sketch shows a wave passing through D before bending back from a higher region. What concern belongs to D?

:::answer
Daylight absorption in D can weaken the wave before it reaches the useful refracting region.
:::

4. Reports are reliable close to a transmitter and far away, with few in the middle. What should net control plan?

:::answer
Arrange an alternate band, relay, or antenna angle rather than assuming more power fills the gap.
:::

5. A trainee draws sky wave as a sharp bounce from a shiny ceiling. How should the caption explain it instead?

:::answer
Describe gradual refraction through an ionized region. Skip describes the return location, not a metal-like mirror.
:::

## Radio connection

Propagation choices turn layers into operating decisions. Before calling a net, ask whether the path is nearby VHF line of sight, regional HF, or long-distance HF. Then choose the band and antenna style that match that path.

When a station is in the skip zone, adding power may not help much. Changing band, time, relay point, or antenna angle often matters more.

For emergency practice, avoid promising that any mode is automatic. NVIS, repeaters, ground wave, and long-hop HF are tools. Conditions decide which tool works today.

## Common mistakes

- Treating the ionosphere as a hard metal-like mirror instead of a region that gradually refracts radio waves.
- Assuming more transmitter power eliminates a skip zone.
- Confusing ground wave with sky wave just because both can be heard beyond the visible horizon.
- Forgetting that the D region is lower than E and F and often causes loss rather than useful long-distance return.
- Calling every VHF opening "skip" when ordinary line of sight or tropospheric bending may explain it.

## Illustration brief

Alt text: Side-view Earth diagram showing direct VHF, ground wave, NVIS, and low-angle sky-wave paths through labelled D, E, F1, and F2 regions.

Description: Draw a gentle curved Earth at the bottom with three stations. Show a short VHF ray between two visible hilltops, a surface-hugging ground wave fading with distance, a steep NVIS ray returning nearby, and a shallow sky-wave ray returning farther away. Above the Earth, label the ionospheric regions in order as D, E, F1, and F2. Mark a bracket for the skip zone between the end of ground-wave coverage and the first sky-wave return.

## Summary

- VHF and UHF usually rely on line-of-sight paths, with the radio horizon slightly beyond the visual horizon.
- Ground wave follows and is affected by the Earth's surface, and it is most useful at lower frequencies.
- Sky wave, or ionospheric wave, is energy refracted by the ionosphere back toward Earth.
- NVIS sends a lower HF signal almost straight up for regional coverage, so plan it below the critical frequency for dependable returns.
- Solar ultraviolet radiation is a major source of ionization; daily ionization is usually highest around midday and lowest shortly before sunrise.
- D, E, F1, and F2 are ordered upward, and the D region is often a daylight absorber on lower HF.
- Skip distance is the first sky-wave return distance, and the skip zone is the uncovered gap before that return.
- E-region single-hop paths are shorter than F2 single-hop paths; use about 2 000 km and about 4 000 km as planning scales.
- Layer height and launch angle set skip geometry more directly than transmitter power does.
