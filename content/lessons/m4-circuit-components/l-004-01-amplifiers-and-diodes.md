---
type: lesson
id: L-004-01
moduleId: M4
categoryIds:
  - B-004
title:
  en: "Amplifiers and diodes"
  fr: null
covers:
  - B-004-001
  - B-004-002
objectives:
  - "State what an amplifier does to a signal."
  - "Explain why linearity matters in radio circuits."
  - "Identify common diode jobs such as rectification, detection, and protection."
prerequisites:
  - L-005-02
  - L-005-04
estimatedMinutes: 30
quizIds:
  - QZ-L-004-01-A
status: draft
---
# Amplifiers and diodes

An amateur station is full of circuits that handle tiny signals. A receiver input may be listening for a weak radio-frequency signal, or RF signal, from an antenna. A microphone may produce only a small audio signal.

An amplifier raises a signal level so the next stage can use it.

Diodes are just as common. They are one-way semiconductor devices. They can steer current and make direct current from alternating current. They can also recover audio from some modulated signals, regulate voltage, glow as indicators, or protect equipment from a backwards supply connection.

## Learning objectives

By the end of this lesson, you can:

- describe gain as an increase in useful signal level;
- choose between RF and audio amplifier jobs at a block-diagram level;
- explain why a non-linear amplifier creates unwanted products;
- describe positive feedback as useful only when controlled;
- identify anode and cathode as diode terminals; and
- match diode behaviour to rectification, detection, voltage regulation, light output, and reverse-polarity protection.

## Amplifiers raise signal level

An amplifier uses energy from a power supply to make a signal larger. The information in the signal should stay recognizable. The same voice waveform, code waveform, or RF pattern is present, but at a greater level.

The increase is called gain. Gain may describe voltage, current, or power, depending on what the circuit is meant to increase.

Gain can be written as a plain ratio or in decibels (dB), as in the AC and decibels lesson. A ratio above 1, or a positive dB figure, means the output is larger than the input, so the block is an amplifier. A stage built to make a signal smaller on purpose is an attenuator; it has loss, not gain.

An RF amplifier works with radio-frequency signals. In a receiver, it can raise a weak antenna signal before later stages select and process it. In a transmitter, later RF stages can raise a clean drive signal toward the power needed at the antenna connector.

An audio amplifier works with sound-frequency signals, such as the output of a microphone or a detector.

Voice radio does not need the full range of human hearing. Most of what makes speech understandable lies roughly between 300 Hz and 3 000 Hz, so a communications audio stage is designed for that range. Even the top of that range is far below any radio carrier frequency.

### In the real world: following a signal through a receiver

A small portable receiver starts with a weak RF signal from the antenna. A front-end RF amplifier raises that RF signal while keeping the tuned frequency and modulation intact.

Later, a detector recovers audio. The audio then goes to an audio amplifier so headphones or a speaker can be driven. The first amplifier handles RF; the second handles sound-frequency audio.

### Worked example: voltage gain in plain language

A test generator applies 0.08 V of audio to a preamplifier. The preamplifier output is 0.80 V with the same waveform shape.

- Given: input E = 0.08 V; output E = 0.80 V.
- Find: voltage gain ratio.
- Formula: gain = output / input.
- Substitute: gain = 0.80 / 0.08.
- Answer: gain = 10 times.
- Sanity check: the waveform is larger, but the extra output energy comes from the amplifier power supply.

### Faded practice: finish a voltage-gain ratio

An audio stage takes a 0.012 V input and produces 0.36 V with the same waveform shape.

- Given: input E = 0.012 V; output E = 0.36 V.
- Find: voltage gain ratio.
- Formula: gain = output E / input E.
- Complete: gain = 0.36 / ___ = ___ times.
- Sanity check: multiply the input by your ratio. Does it give the output?

Fill the gaps before checking below.

### Check your work: finish a voltage-gain ratio

0.36 / 0.012 = 30 times. The ratio describes voltage, not power gain. The output energy comes from the stage power supply.

## Linearity keeps signals clean

A linear amplifier changes signal size without changing the shape more than intended. If the input waveform rises smoothly, the output should rise smoothly by the same proportion. If the input crosses through a low point, the output should cross through a matching low point.

A non-linear amplifier does not preserve that shape. Peaks may flatten. One half of a waveform may be treated differently from the other. The stage may also be driven outside its proper operating range.

The result is distortion. In radio work, distortion can create unwanted frequency products that waste power and may interfere with other users.

Efficiency is a different idea. Amplifier efficiency is the ratio of useful output power to DC power taken from the supply. A clean amplifier can still waste heat, and an efficient stage can still be badly distorted if it is misused. Keep the ideas separate: linearity is about signal shape; efficiency is about power conversion.

### Positive feedback and oscillation

Feedback means part of a stage's output signal returns to its input or an earlier point. Negative feedback returns the signal so that it opposes the input. That trades away some gain for steadier, cleaner behaviour, so many amplifiers use it on purpose.

Positive feedback returns the signal in step with the input, so it adds to the input instead of opposing it. Each trip around the loop can then make the signal bigger.

A stage starts to oscillate when both of these are true at some frequency:

- the returned signal arrives in step, or in phase, with the input; and
- after one trip around the loop, it is larger than the signal that started it.

Even tiny electrical noise is then enough to start the process. The stage keeps feeding itself, and the signal grows each trip. As it grows, the stage nears its limits and its gain falls. The signal stops growing when one trip around the loop returns exactly as much as it started with. The output then holds steady with no input signal at all. That is oscillation.

An oscillator is designed to meet these conditions on purpose, at one chosen frequency. In an amplifier, excessive positive feedback meets them by accident. The stage oscillates when it was supposed to amplify. That can cause squeals, false signals in a receiver, or unwanted transmitted signals that interfere with other stations.

A squealing public-address system is an everyday analogy. Sound from the speaker re-enters the microphone, gets amplified again, and grows into a tone. RF circuits can do the same thing invisibly if layout, shielding, or feedback paths are poor.

### Misconception: louder always means better

- Mistaken idea: any larger output signal is an improvement.
- Correction: the wanted signal must stay clean enough for the job. Distortion can create unwanted products.

## Diodes conduct mainly one way

A semiconductor diode has two electrodes: an anode and a cathode.

A diode conducts when it is forward biased. That means the anode is more positive than the cathode. There is no sharp switch-on point: the current is tiny at first and then rises steeply as the forward voltage increases. A common small silicon diode carrying a few milliamperes has a forward drop of roughly 0.6 to 0.7 V. Datasheets state the forward drop at a stated current. When the cathode is the more positive end, the diode is reverse biased. It then blocks current, apart from a tiny leakage current or special breakdown behaviour.

Conventional current is described as flowing from anode to cathode when a diode conducts. Electron flow is opposite: electrons move from cathode toward anode. Both descriptions appear in electronics, so always notice which convention is being used.

The circuit symbol is a triangle pointing at a short bar. The triangle points in the direction of conventional current, and the bar marks the cathode. Real parts usually have a painted band or other marking near the cathode lead.

### Memory trick: cathode has the bar

- Helps remember: the cathode end of a common diode symbol.
- Trick: the cathode is on the line, or bar, side of the symbol.
- Limit: this helps with the schematic symbol. Always check the datasheet or package marking for a real part.

::figure amplifiers-diodes
Alt text: A clean block diagram showing a weak signal entering an amplifier, a larger matching signal leaving it, and a diode symbol labelled anode and cathode.
Text equivalent:
- A weak sine wave enters the amplifier and a larger same-frequency sine wave leaves.
- The supply symbol is connected to the amplifier.
- The diode is labelled anode and cathode, with conventional current one way and e- flow the opposite way.
::

## Rectifiers, detectors, and protectors

Rectification is changing alternating current into current that flows one way. AC reverses direction every half-cycle. A single diode conducts during the half-cycles that make its anode positive and blocks the others.

The output then flows one way, but it rises and falls in pulses. That is pulsating DC. A power supply normally follows the rectifier with filtering, usually a large capacitor, so the result becomes smoother DC.

Detection uses diode non-linearity to recover information from some RF signals. For example, a simple envelope detector can recover audio variations from an amplitude-varying RF signal. The important Basic-level idea is that a diode can recover information; receiver design details come later.

A diode can also protect against reverse polarity. If a series diode is installed in the positive lead, it conducts when the supply is connected correctly. It blocks if the supply is connected backwards.

A fuse handles overcurrent; a diode in this example handles direction.

### In the real world: reverse-polarity protection

A club builds a small field-day accessory with a series diode at the DC input. With the battery connected the intended way, the diode is forward biased and the accessory receives power.

If the leads are accidentally swapped, the diode is reverse biased and current is blocked, helping prevent damage. That protection has trade-offs, such as a voltage drop across the diode.

## Special-purpose diodes

A Zener diode is designed to operate in reverse breakdown at a specified voltage. Used with a current-limiting resistor, it can hold a point in a circuit near a chosen voltage. That makes it useful for simple voltage regulation or voltage reference duties.

A light-emitting diode, or LED, emits light when forward current flows through it. The colour depends mainly on the semiconductor material and device construction, not on the colour you see from the outside of the package. LEDs are common on radios as power, transmit, receive, and status indicators.

Diode ratings matter. A real diode has a maximum forward current, a reverse-voltage rating, heat limits, and switching-speed limits. For this lesson, focus first on recognizing what the diode is being asked to do.

### In the real world: USB LED indicator

An LED needs a series resistor. Suppose a red LED drops about 2.1 V and should run near 20 mA from a 5.0 V USB source.

- Given: source E = 5.0 V; LED drop = 2.1 V; resistor E = 2.9 V; target I = 20 mA = 0.020 A.
- Find: series resistance R.
- Formula: R = resistor E / I.
- Substitute: R = 2.9 V / 0.020 A.
- Answer: R = 145 ohms ideal.
- Sanity check: the resistor drops the extra voltage that the LED does not use.

Real resistors come in standard values. The common E12 series has 12 standard values in each factor-of-ten range. Pick the next standard value above the ideal one, so the nominal current lands at or a little below the target. The next E12 value above 145 ohms is 150 ohms. With 150 ohms, nominal current is I = 2.9 V / 150 ohms = 0.0193 A, or 19.3 mA. Resistor power is P = 0.0193 A x 2.9 V = 0.056 W, so a 0.25 W resistor has margin.

Nominal is not worst case. A ± 5 % resistor marked 150 ohms may measure as low as 142.5 ohms, and then the current is about 20.4 mA. The source voltage and LED drop also vary from part to part. If this LED's drop were only 1.8 V with that same 142.5 ohms, the current would be I = 3.2 V / 142.5 ohms = about 22.5 mA. Here, 20 mA is a design target, not a strict limit. If a current must never be exceeded, aim lower. Then check the worst case: highest expected source voltage, lowest resistor value within tolerance, and lowest LED forward drop from the datasheet. Keep that worst-case current within the LED and resistor ratings.

### In the real world: 9 V battery LED indicator

The same red LED from a 9.0 V battery needs more series resistance because the resistor must drop more voltage.

- Given: source E = 9.0 V; LED drop = 2.1 V; resistor E = 6.9 V; target I = 20 mA = 0.020 A.
- Find: series resistance R.
- Formula: R = resistor E / I.
- Substitute: R = 6.9 V / 0.020 A.
- Answer: R = 345 ohms ideal.
- Sanity check: a higher source voltage needs more resistance for the same LED current.

A common E12 choice above the ideal value is 390 ohms. Current becomes I = 6.9 V / 390 ohms = 0.0177 A, or 17.7 mA. Resistor power is P = 0.0177 A x 6.9 V = 0.122 W, so a 0.25 W resistor is suitable.

### Faded practice: complete an LED resistor choice

For a training indicator, assume an LED drop of 1.8 V from a 6.0 V source. Target current is 14 mA. Find the ideal series resistance before selecting a real rated part.

- Given: source E = 6.0 V; LED drop = 1.8 V; resistor E = 4.2 V; I = 14 mA = ___ A.
- Find: ideal series resistance and resistor heat.
- Formula: R = resistor E / I; P = I x resistor E.
- Complete: R = 4.2 V / ___ A = ___ ohms; P = ___ A x 4.2 V = ___ W.
- Sanity check: if source voltage rises with the same LED and target current, should the resistance rise too?

Fill the gaps before checking below.

### Check your work: complete an LED resistor choice

14 mA = 0.014 A. Ideal R = 4.2 / 0.014 = 300 ohms. Heat is 0.014 x 4.2 = 0.0588 W, about 0.059 W. Check real LED and resistor ratings. A higher source voltage needs more series resistance for the same current.

## Try it

1. A receiver preselector, or tuned input filter, already chose the station, but the signal is still too small for the mixer, the stage that changes frequency. What should the next block do?

:::answer
The next block should raise the RF level without changing the station's frequency.
:::

2. A speech processor is an audio stage that changes microphone audio before transmission, and a modulator applies that information to a carrier. If the processor receives only a few millivolts from a headset mic, what stage would help?

:::answer
Choose an audio gain stage because the information is still sound-frequency speech.
:::

3. A battery-powered accessory includes a series diode and now measures about one diode drop less at its circuit board. Explain the trade-off.

:::answer
The diode can block a reversed battery, but it also drops some voltage during normal operation.
:::

4. A waveform leaving an amplifier has clipped peaks. What does that suggest?

:::answer
That is a warning sign of non-linearity and distortion.
:::

5. A builder powers a sensitive audio accessory from a transformer winding through a single diode, with no filtering after the diode. The accessory hums loudly. What is the most likely cause, and what is missing?

:::answer
A diode alone delivers one-direction pulses, not steady DC, and that ripple is the most likely source of the hum. Add filtering after the diode first; if hum remains, look for other causes such as wiring or grounding.
:::

## Radio connection

Amplifiers and diodes are not isolated textbook parts. In a handheld transceiver, small-signal amplifiers handle receive signals, microphone audio, and speaker audio. Diodes may protect the DC input, steer signals, detect RF, clamp relay-coil voltage spikes, or light the front panel.

When troubleshooting, ask what role a part is playing. A failed amplifier may make a signal weak or distorted. A failed diode may leave a supply unprotected, stop rectification, defeat detection, or keep an indicator dark.

## Common mistakes

- Treating gain as the same thing as volume. Gain can apply to RF voltage, RF power, audio voltage, or other signal quantities.
- Assuming any larger output is good. An amplifier must increase the wanted signal without unacceptable distortion.
- Confusing an oscillator with an amplifier. An oscillator creates a repeating signal; an amplifier raises an existing signal level.
- Forgetting that electron flow and conventional current use opposite directions in a diode.
- Thinking a Zener diode boosts voltage. Its Basic-level role is to regulate or maintain a voltage when used in a suitable circuit.
- Assuming reverse-polarity protection is the same as overcurrent protection. A fuse or current limiter handles excessive current; a diode handles direction in the examples here.

## Illustration brief

Alt text: A clean block diagram showing a weak signal entering an amplifier, a larger matching signal leaving it, and a diode symbol labelled anode and cathode.

Description: Draw two ink-brush panels. In the first panel, a small sine wave enters a rectangle labelled "amplifier" and a taller sine wave leaves it; add a tiny battery symbol to show power-supply energy. In the second panel, draw a diode schematic symbol with the anode on the left and the cathode line on the right. Add arrows for forward conventional current and a note that electron flow is opposite.

## Summary

- An amplifier increases signal level using energy from its power supply.
- Gain may describe voltage, current, or power increase.
- RF amplifiers handle radio-frequency signals; audio amplifiers handle sound-frequency signals.
- Linearity preserves waveform shape; non-linearity causes distortion and unwanted products.
- Excess positive feedback can make an amplifier oscillate: the returned signal is in step with the input and strong enough to keep itself going.
- A diode has an anode and cathode and conducts mainly when forward biased.
- Diodes are used for rectification, detection, voltage regulation, light emission, and polarity protection.
- An LED indicator needs a series resistor sized for current and power.
