---
type: lesson
id: L-008-02
moduleId: M8
categoryIds:
  - B-008
title:
  en: "Transmitter emissions, harmonics, and keying faults"
  fr: null
covers:
  - B-008-003
  - B-008-004
objectives:
  - "Distinguish intermodulation, spurious emissions, harmonics, parasitic oscillation, splatter, and key clicks."
  - "Trace simple harmonic frequencies using multiplication."
  - "Explain how overdrive, overmodulation, shielding problems, and keying waveform faults create unwanted transmitted energy."
prerequisites:
  - L-008-01
  - L-007-01
estimatedMinutes: 35
quizIds:
  - QZ-L-008-02-A
status: draft
---
# Transmitter emissions, harmonics, and keying faults

A transmitter is intended to put most of its RF energy on the selected operating frequency and within the needed bandwidth. Real circuits need filtering, shielding, clean drive, and proper keying shape because non-linear stages can create energy at other frequencies.

The previous lesson covered receiver-side and device-side cures. This lesson covers transmitter-side faults: first the names for unwanted outputs, then harmonics, overdrive, key clicks, and parasitic oscillation, and finally a troubleshooting sequence. If your station is producing unwanted transmitted outputs, stop using that setup until the cause is found and corrected.

## Learning objectives

By the end of this lesson, you can:

- define harmonic emissions as multiples of a fundamental frequency;
- trace simple harmonic frequencies using multiplication;
- distinguish out-of-band emissions from spurious emissions;
- explain how overdrive and overmodulation create unwanted transmitted energy;
- recognize key clicks and parasitic oscillation as transmitter problems; and
- connect transmitter emission symptoms to filtering, shielding, drive, and repair.

## Spurious emissions and intermodulation

Every transmission needs some bandwidth to carry its information. The necessary bandwidth is the width the mode really needs, such as roughly 3 kHz for an SSB voice signal. Unwanted emissions are any transmitted energy outside that width. They come in two groups, named by where they come from.

| Group | Where it comes from | Where it appears | Examples |
|---|---|---|---|
| Out-of-band emission | The modulation or keying process itself | Just outside the necessary bandwidth | Splatter from overmodulation, key clicks from harsh keying |
| Spurious emission | Other unwanted processes in the transmitter | Outside the necessary bandwidth, near or far from the signal | Harmonics, parasitic oscillations, intermodulation and other mixing products |

Intermodulation happens when RF signals pass through a non-linear stage and the stage makes extra sum-and-difference signals. The previous lesson showed it in receivers and in external metalwork. It can also happen inside your transmitting equipment. What the products are called depends on how they were made as well as where they land:

- products inside the necessary bandwidth distort your own signal, but they are not unwanted emissions;
- distortion of your own modulated signal, such as an overdriven SSB stage, spreads energy immediately outside the necessary bandwidth as splatter, which is treated as an out-of-band emission; and
- products made by mixing separate signals, such as two transmit signals in one stage or a strong outside signal reaching your amplifier, are spurious emissions when they fall outside the necessary bandwidth, whether close to your signal or far from it.

The definitions set no fixed frequency gap between the two groups. A spurious product can sit right beside your signal, so ask what process made it, not only how far away it is.

A spurious emission may come from poor shielding, faulty stages, unwanted mixing, overdriven circuits, or oscillation inside equipment. Unlike receiver overload, this is a transmitter or transmitter-accessory problem and must be corrected.

A clean transmitter has filtering, shielding, and stages adjusted so the wanted signal dominates and unwanted outputs are suppressed. Its metal covers are part of that shielding. Operating with covers or shields removed can change grounding and shielding enough to let unwanted energy radiate. Covers also keep hands away from dangerous voltages, so a clean emissions check on an uncovered unit does not make it safe to use that way. Refit covers before operating. If equipment runs hot, fix the cooling safely, for example with better airflow or a lower duty cycle, rather than leaving covers off.

The map below puts the transmitter faults from this lesson beside the two receiver-side problems from the previous lesson.

::figure interference-troubleshooting-map
Alt text: A troubleshooting map that separates receiver overload, audio rectification, and transmitter spurious emissions.
Text equivalent:
- Overload panel: a large off-channel arrow and a smaller wanted arrow enter the receiver input.
- Audio rectification panel: a speaker lead picks up RF and feeds a diode-like detector at a speaker input.
- Spurious outputs panel: the transmitter has a thick wanted output arrow plus smaller unwanted output paths above and below it.
::

## Harmonics

A harmonic is a signal at an integer multiple of a fundamental frequency. An integer is a whole number, such as 2, 3, or 4. The fundamental frequency is the operating frequency or source frequency you start from. The second harmonic is the fundamental x 2. The third harmonic is the fundamental x 3.

Accessible text formula:

harmonic frequency = fundamental frequency x harmonic number

Harmonics from a transmitter are unwanted because they can fall in other services or other amateur bands. A harmonic problem often affects only devices or receivers whose frequency range lines up with a multiple. That differs from receiver overload, which often affects more channels. Overload can still vary from band to band, so test the frequency relationship rather than relying on band switching alone.

A harmonic also moves when you retune. If you shift the fundamental, the second harmonic shifts twice as far and the third harmonic three times as far. Checking for that movement is a stronger test than one matching calculation.

If a problem gives a band name instead of a frequency, use the compact band-name table from L-007-01. Band names are only rough wavelength labels. Multiply the band's real frequency limits, not a value worked out from the band name. For example, a 17 m signal near 18.1 MHz has a second harmonic near 36.2 MHz.

Filtering and shielding reduce the strength of a harmonic, not its frequency.

Harmonics are not only a transmitter issue. Switching power supplies can make harmonics of their switching rate. If a charger switches at 100 kHz, its 70th harmonic is 70 x 100 kHz = 7 000 kHz = 7.0 MHz. That is why a small supply can disturb HF reception, as the previous lesson described.

### Worked example: finding a harmonic

A transmitter is operating on 3.6 MHz in the 80 m band. A club member with a measuring receiver hears an unwanted signal from it at 10.8 MHz.

- Given: operating frequency = 3.6 MHz; unwanted frequency = 10.8 MHz.
- Find: harmonic number.
- Formula: harmonic number = unwanted frequency / operating frequency.
- Substitute: harmonic number = 10.8 / 3.6.
- Answer: harmonic number = 3, so the unwanted signal is probably the third harmonic.
- Sanity check: 3.6 MHz x 3 = 10.8 MHz.

The whole-number result supports the harmonic idea. A retuning check, as in the next practice, makes it stronger. The cure is not to retune the measuring receiver. The transmitter output filtering, drive level, and amplifier operation need attention.

### Faded practice: finish a harmonic comparison

A low-power test into a dummy load finds an unwanted output above an 80 m carrier.

- Given: carrier = 3.55 MHz; unwanted output = 14.2 MHz.
- Find: harmonic number and the corresponding frequency after retuning the carrier to 3.75 MHz.
- Formula: harmonic number = unwanted / carrier; new harmonic frequency = new carrier x harmonic number.
- Complete: number = 14.2 / ___ = ___; new frequency = 3.75 x ___ = ___ MHz.
- Sanity check: Does the frequency ratio stay an integer multiple under the harmonic hypothesis?

Fill the gaps before checking below.

### Check your work: finish a harmonic comparison

14.2 / 3.55 = 4. The corresponding fourth harmonic at a 3.75 MHz carrier is 15.0 MHz. If the unwanted output moves to 15.0 MHz, frequency tracking supports the hypothesis. Note that 14.2 MHz is inside the 20 m amateur band, so this harmonic would interfere with other amateurs. Fix the unwanted output before on-air use.

### In the real world: 60 Hz hum is a different problem

Canadian household AC power is 60 Hz. A full cycle takes 1 / 60 s = 0.0167 s, or 16.7 ms. That low audio-frequency hum often points to power wiring, grounding, shielding, or audio coupling.

A transmitter harmonic is different. If an RF signal starts at 3.7 MHz, the next integer multiples are 7.4 MHz and 11.1 MHz. Those are RF frequencies, not a 60 Hz hum.

### Faded practice: finish an audio-cycle conversion

Compare a measured audio tone with an RF harmonic; use the period relationship shown above.

- Given: audio tone = 250 Hz.
- Find: time for a complete cycle in seconds and milliseconds.
- Formula: period = 1 / frequency; milliseconds = seconds x 1 000.
- Complete: period = 1 / ___ = ___ s; period = ___ x 1 000 = ___ ms.
- Sanity check: Is this an audio timing result rather than an integer multiple of an RF carrier?

Fill the gaps before checking below.

### Check your work: finish an audio-cycle conversion

Period = 0.004 s = 4 ms. An audio tone by itself does not prove that a transmitter is radiating RF harmonics.

### Misconception: hum is the same as RF harmonics

- Mistaken idea: a power-line hum during transmitting is the same problem as RF harmonics.
- Correction: hum and RF harmonics have different causes and frequencies. Check the symptom before choosing a filter.

## Overdrive, overmodulation, flat topping, and splatter

Amplifiers and modulators must operate in their intended linear range. A linear stage gives an output that is a scaled copy of its input. Drive is the signal fed into a stage: audio into the modulator, or RF into an amplifier. Too much drive pushes a stage past its linear range.

If an SSB transmitter is driven too hard, its voice peaks are clipped flat because the stage cannot go any higher. This flattening of the peaks is called flat topping. The non-linear operation creates extra side energy and distortion.

Overmodulation means the audio drive or modulation level is too high for the transmitter to reproduce cleanly. The extra energy spreads the signal beyond its necessary bandwidth, and other stations hear it as splatter on nearby frequencies. Splatter is an out-of-band emission, because it comes from the modulation process.

Excessive microphone gain is a common cause of SSB flat topping and overmodulation. More audio gain does not make the signal more readable once the transmitter is clipping. It usually makes the signal wider and less pleasant.

The same rule applies to RF power amplifier stages. An overdriven RF stage distorts the RF waveform, and a distorted waveform contains extra harmonics. Proper drive level, correct loading, intact output filtering, and the manufacturer's recommended adjustments all matter.

A low-pass filter at a transmitter output can reduce harmonics, but only if it is the right filter. Its cut-off must sit above every frequency you intend to transmit, so the wanted signal passes. Its stopband, the range it strongly attenuates, must cover the harmonics you need to reduce. It must also match the line impedance and be rated for the transmitter's power.

Real filters also have a transition band between the cut-off and the stopband, where attenuation is still building up. Read the filter's published response rather than assuming every frequency just above the cut-off is strongly reduced.

For example, a typical HF low-pass filter passes everything up to about 30 MHz. With a 14.1 MHz signal, the second harmonic at 28.2 MHz is inside its passband and gets little help. The third harmonic at 42.3 MHz may be well reduced, but only if the published response shows that frequency in the stopband.

Harmonics below the cut-off need filtering that suits the band in use. Suppose an external amplifier on 3.6 MHz makes a second harmonic at 7.2 MHz. The transceiver's filters cannot help, because the harmonic is made after them. The amplifier's own output filtering must handle it, or you need a filter after the amplifier that passes the 80 m band, strongly attenuates 7.2 MHz, and is rated for the amplifier's power.

Put the filter in the coax right after the last stage that makes RF power: the transceiver, or an external amplifier if you use one. It cannot remove splatter, because splatter sits just beside the signal, inside the frequencies the filter passes. Splatter is mainly fixed by correcting the audio drive.

### In the real world: microphone gain

An operator keeps raising microphone gain to make the power meter swing higher. Past a certain point the meter barely rises, but stations on nearby frequencies start reporting splatter. Turning the gain back down lowers the meter reading slightly, yet the voice becomes clearer and the reports stop.

The high setting was pushing stages into non-linear operation. A slightly lower meter reading is a fair trade for a clean signal.

## Key clicks and waveform shape

In Morse transmission, the carrier switches on and off to form dots and dashes. The rise time is how long the carrier takes to build up at the start of each element. The decay time is how long it takes to die away at the end. Together they set the shape of the keyed waveform.

Smooth, unhurried edges keep the signal in a reasonable bandwidth. If the carrier turns on and off too abruptly, the sharp edges contain extra side energy. Receivers on nearby frequencies hear this as clicks either side of the signal. These key clicks are an out-of-band emission.

There are two kinds of click, and they point to different places:

- Clicks heard only nearby, such as in your own house, can come from the key contacts themselves. Making and breaking the key circuit can create a small spark and a burst of broadband RF.
- Clicks heard at a distant receiver travel out with your signal. They usually point to rise and decay times of the transmitted carrier that are too sharp.

Key clicks are not fixed by sending slower with the same harsh waveform. Each element would still start and stop too sharply. A keying filter is a small network that slows the rise and decay. Check that filter, and check the later RF stages, which can sharpen a well-shaped waveform again. The goal is to shape the rise and decay times, not to hide the problem.

### In the real world: sharp keying

A home-built CW transmitter sounds strong at the station monitor, but a friend several kilometres away reports clicking above and below the signal. The sidetone in the shack sounds normal.

The monitor tone only proves that the operator can hear keying locally. The wide clicking report points to a transmitter waveform problem. Inspect the keying-shape network, amplifier bias during keying, and any stages that are being driven abruptly.

## Parasitic oscillation

A parasitic problem occurs when a stage starts generating extra RF on its own instead of doing only its intended job. This is called parasitic oscillation. The usual trigger is unintended positive feedback, where some of a stage's output leaks back to its input in step with it. The leak can come through stray capacitance, lead inductance, layout, or poor neutralization. Neutralization means cancelling unwanted feedback in an amplifier stage. The extra frequency may sit above or below the intended operating frequency and does not have to be an exact harmonic.

Symptoms can include unstable output, unusual current, reports of interference away from the operating frequency, or trouble that appears only with a particular load or power level. These symptoms are clues; measurement with suitable test equipment confirms the cause. Because parasitics can damage equipment and radiate unwanted energy, stop transmitting until the cause is found. Amplifiers can hold dangerous voltages, so internal repair belongs to someone qualified to do it safely.

## A transmitter-side troubleshooting sequence

When a symptom points back to your transmitted signal, move from broad observations to the transmitter chain. Do tests at low power, briefly, and into a dummy load where you can. Remember that a dummy load reduces radiation but does not remove it completely.

1. Check whether the problem has a harmonic relationship to the operating frequency, and whether it moves when you retune.
2. Reduce power or drive briefly. Unwanted outputs from overdrive usually drop faster than the wanted signal; one that starts or stops suddenly at a certain level suggests a parasitic.
3. Confirm that audio or RF drive is not excessive.
4. Check covers, shields, grounding, and output filtering, with the equipment switched off before you touch anything.
5. Inspect keying-shape circuits if the symptom is clicking near a CW signal.
6. Stop using any setup that shows parasitic oscillation, strong harmonics, or other spurious emissions until it is repaired.

Each step gives evidence, not final proof. A clean result on one check does not clear the others. Keep notes. A written log prevents circular troubleshooting and makes it easier to ask another amateur or technician for help.

## Try it

Try these before reading the feedback below.

1. A test carrier is 3.52 MHz and an unwanted output is 17.6 MHz. Which harmonic relationship fits?

:::answer
17.6 / 3.52 = 5, so the fifth harmonic fits. Retuning the carrier would confirm it if the output moves five times as far.
:::

2. A CW change reduces RF-envelope rise time from about 6 ms to below 1 ms, and a nearby-frequency monitor hears ticks. Why is slower sending insufficient?

:::answer
Each carrier element still has abrupt edges. Correct the keying-shape network and following stages before on-air use.
:::

3. An amplifier's current and harmonic levels rise sharply as drive is advanced. Which adjustment should be checked before blaming the antenna?

:::answer
Reduce RF drive and follow the manufacturer's tuning guidance for clean operation.
:::

4. Unwanted energy appears just outside the needed bandwidth during voice peaks. Which transmitter setting deserves an early check?

:::answer
Check audio drive or microphone gain; overmodulation can create splatter.
:::

5. A transmitter is stable with one load but radiates an extra unstable output with another. What fault should be considered?

:::answer
Investigate parasitic oscillation or unintended feedback before further transmitting.
:::

## Radio connection

A clean transmitted signal protects other spectrum users and other amateurs. Harmonics, spurious emissions, splatter, key clicks, and parasitic oscillations waste power and can create interference far from the intended contact.

The same station can have both receiver-side and transmitter-side work to do. Receiver input filters and ferrites help when the problem is pickup or overload. Transmitter filtering, shielding, proper drive, and repair help when your station is making unwanted outputs.

## Common mistakes

- Calling every interference problem a harmonic because it happens during transmitting.
- Forgetting to multiply the fundamental by an integer when checking harmonic relationships.
- Confusing power-line hum with RF harmonics from a transmitter.
- Increasing microphone gain to solve weak audio reports when the real problem is overdrive.
- Ignoring key clicks because the local sidetone sounds normal.
- Continuing to transmit after credible evidence of spurious emissions from your station.
- Operating equipment with covers or shields removed and assuming the RF output is unchanged.
- Treating a clean emissions check as proof that uncovered equipment is electrically safe.
- Expecting a transmitter low-pass filter to remove splatter close to the signal.

## Illustration brief

Alt text: A troubleshooting map that separates receiver overload, audio rectification, and transmitter spurious emissions.

Description: Draw three columns. The first column shows a receiver input with a large off-channel arrow crowding a small wanted arrow, labelled "front-end overload." The second shows a speaker lead acting as an antenna feeding a small diode symbol, labelled "audio rectification." The third shows a transmitter with one wanted output arrow and smaller unwanted arrows, labelled "spurious outputs." Use simple line art and text labels rather than colour-only coding.

## Summary

- Intermodulation creates new frequency components in non-linear devices.
- Out-of-band emissions, such as splatter and key clicks, come from the modulation or keying process and sit just outside the necessary bandwidth.
- Spurious emissions are other unwanted transmitter outputs outside the necessary bandwidth and include harmonics, parasitics, and intermodulation or mixing products, which can land near the signal or far from it.
- Harmonics are unwanted signals at integer multiples of the operating frequency, and they move when the operating frequency moves.
- A 60 Hz hum is a low-frequency power or audio problem, not proof of transmitter RF harmonics.
- Overdriven RF stages and excessive audio drive can create harmonics, flat topping, and splatter. A low-pass filter whose cut-off passes the operating band and whose stopband covers the harmonics can reduce them, but it cannot remove splatter.
- Key clicks come from abrupt CW keying edges or key-circuit interference paths.
- Parasitic oscillation means a stage is generating unwanted RF and should be fixed before transmitting.
