---
type: lesson
id: L-005-01
moduleId: M5
categoryIds:
  - B-005
title:
  en: "Units, conductors, and current"
  fr: null
covers:
  - B-005-001
  - B-005-002
objectives:
  - "Convert between common radio units and prefixes."
  - "Distinguish conductive and insulating materials."
  - "Relate electric charge flow to current in a circuit."
prerequisites: []
estimatedMinutes: 30
quizIds:
  - QZ-L-005-01-A
status: draft
---
# Units, conductors, and current

Radio starts with a few simple measurements. A receiver dial, a power supply label, a capacitor value, and a battery current reading all use metric prefixes. A prefix moves the decimal point by a known amount.

Do not try to memorize every possible conversion as a separate fact. Learn the common prefixes, keep the unit attached to the number, and ask whether the answer should become larger or smaller when you change units.

## Learning objectives

By the end of this lesson, you can:

- convert between hertz, kilohertz, megahertz, and gigahertz;
- convert between amperes, milliamperes, volts, millivolts, watts, milliwatts, ohms, kilohms, farads, picofarads, henries, microhenries, and millihenries;
- identify common conductors and insulators;
- describe current as electric charge moving through a complete path; and
- explain why resistance, conductance, voltage drop, temperature, and DC polarity matter in simple circuits.

## The metric prefix ladder

A prefix tells you how many base units are being counted. In Basic exam electronics, the most common prefixes are these:

| Prefix | Symbol | Meaning | Example |
|---|---:|---:|---|
| giga | G | 1 000 000 000 times the base unit | 4 GHz = 4 000 MHz |
| mega | M | 1 000 000 times the base unit | 7 MHz = 7 000 kHz |
| kilo | k | 1 000 times the base unit | 2.5 kHz = 2 500 Hz |
| base unit | none | a whole unit | ampere is the base current unit |
| milli | m | a thousandth | 0.37 A = 370 mA |
| micro | µ | a millionth | 4 mH = 4 000 µH |
| pico | p | a trillionth | 0.47 µF = 470 000 pF |

::figure metric-prefix-ladder
Alt text: Metric prefix ladder from giga to pico showing multiply or divide direction arrows and a skipped nano marker between micro and pico.
Text equivalent:
- Prefix order in the lesson table: G giga, M mega, k kilo, base unit, m milli, µ micro, p pico; the figure marks nano as skipped between micro and pico.
- Moving toward smaller units multiplies by 1 000 for each adjacent active step through micro; moving toward larger units divides by 1 000 for those same steps.
- The micro-to-pico step is x 1 000 000 toward pico, or ÷ 1 000 000 toward micro, because nano is only shown as a skipped marker and is not included in this table.
- Example: 14.230 MHz = 14 230 kHz.
::

When you change from a large unit to a smaller unit, the number gets larger. When you change from a small unit to a larger unit, the number gets smaller.

### Memory trick: prefix ladder

- Helps remember: the usual electronics prefix order from large to small.
- Trick: giga, mega, kilo, base, milli, micro, nano, pico can be remembered as "Great Mighty Kings Make Micro Nano Pico."
- Limit: the sentence has no word for the base unit, and three of its words start with M (mega, milli, micro). Use it with the table, not by itself.
- Watch the gap: this lesson's table leaves out nano. Most neighbouring rows differ by 1 000, but going straight from micro to pico is a jump of 1 000 000.

### Worked example: MHz to kHz

A frequency is 14.230 MHz.

- Given: frequency = 14.230 MHz; mega is 1 000 times kilo.
- Find: the frequency in kilohertz.
- Formula: kHz = MHz x 1 000.
- Substitute: 14.230 x 1 000 = 14 230.
- Answer: 14.230 MHz = 14 230 kHz.
- Sanity check: kilohertz is the smaller unit, so the number is larger.

### Worked example: mA to A

A receiver accessory draws 450 mA.

- Given: current = 450 mA; milli means a thousandth of the base unit.
- Find: current in amperes.
- Formula: amperes = milliamperes / 1 000.
- Substitute: 450 / 1 000 = 0.45.
- Answer: 450 mA = 0.45 A.
- Sanity check: amperes are larger units, so the number is smaller.

### Worked example: pF to µF

A small bypass capacitor is marked 470 000 pF.

- Given: capacitance = 470 000 pF; a microfarad contains a million picofarads.
- Find: capacitance in microfarads.
- Formula: µF = pF / 1 000 000.
- Substitute: 470 000 / 1 000 000 = 0.47.
- Answer: 470 000 pF = 0.47 µF.
- Sanity check: picofarads are tiny, so the number is much smaller in microfarads.

### Faded practice: finish a prefix change

A coil label gives millihenries, but your parts list uses microhenries.

- Given: L = 2.7 mH; 1 mH = 1 000 µH.
- Find: the same inductance in microhenries.
- Formula: µH = mH x 1 000.
- Complete: 2.7 x ___ = ___ µH.
- Sanity check: Should smaller units give a larger number?

Fill the gaps before checking below.

### Check your work: finish a prefix change

2.7 x 1 000 = 2 700 µH. The coil value stayed the same; only its unit changed.

### In the real world: reading a charger label

A USB charger label might list its output as 5.0 V and 2 400 mA. The volts give the electrical pressure the charger supplies. The current figure is the most current the charger is rated to supply at that voltage. A connected phone draws only what it needs, up to that limit.

Labels often mix prefixes, so convert before comparing: 2 400 mA / 1 000 = 2.4 A. Some labels also list watts (W), the unit of power. Lesson 2 explains power and how to calculate it.

### Faded practice: finish a label power check

Optional preview: lesson 2 teaches power. For now, take one formula as given: a label's watts equal its amperes times its volts, P = I x E. The skill to practise here is converting milliamperes to amperes before you multiply.

- Given: E = 8.0 V; I = 2 200 mA.
- Find: rated output power P.
- Formula: P = I x E.
- Complete: I = 2 200 / ___ = ___ A; P = ___ A x 8.0 V = ___ W.
- Sanity check: Should the power exceed 8 W when current exceeds 1 A?

Fill the gaps before checking below.

### Check your work: finish a label power check

I = 2 200 / 1 000 = 2.2 A, so P = 2.2 x 8.0 = 17.6 W. Using 2 200 directly would give 17 600 W, far too much for a charger. This checks the label relationship, not a promise that every connected device draws that power.

## Conductors, insulators, and semiconductors

A conductor lets electric charge move easily. In electrical terms, a good conductor has low resistance. Silver, copper, gold, and aluminum are all good conductors.

Copper conducts better than aluminum and is practical to work with. That is why copper is the usual choice in radio gear, power cables, and house wiring.

An insulator resists current flow. Glass, air, porcelain, many plastics, Teflon, mica, and dry wood are common insulating materials. Insulators hold conductors apart so current goes where the circuit designer intended.

Some materials sit between those two behaviours. A semiconductor such as silicon conducts a little, and its conduction can be controlled. That property makes diodes and transistors possible.

Carbon is a different in-between case. It conducts, but much less well than good metals. That makes it useful in some resistors, but it is neither a good conductor nor a good insulator.

### In the real world: a coax cable cross-section

A coaxial cable is a good parts lesson in one object. The centre conductor carries signal current. Plastic insulation keeps it from touching the shield. The shield provides a return path and helps keep unwanted fields out.

If the centre conductor touches the shield, the cable can become a short circuit. If the centre conductor breaks, the cable can become an open circuit. The conductor and insulator jobs both matter.

## Current, resistance, and conductance

Current is charge moving through a complete circuit path. The symbol for current is I, and the unit is the ampere, abbreviated A.

Resistance is opposition to current flow. Its symbol is R, and its unit is the ohm. Low resistance means current can flow easily. High resistance means current has a harder path.

Conductance is the inverse of resistance. It describes how easily current can flow. If resistance is high, conductance is low. If resistance is low, conductance is high.

### Misconception: current can cross any gap

- Mistaken idea: current can keep flowing through a simple broken wire because voltage is still present.
- Correction: current in an ordinary low-voltage circuit needs a complete conductive path. Air is normally an insulator.

## Voltage drop and polarity

Voltage is electrical pressure, also called potential difference. It is always measured between two points.

### Analogy: electrical pressure and voltage

- Helpful part: pressure can push water through a pipe, like voltage can push charge through a circuit.
- Limit: a cut water pipe can spill water, but a broken wire usually stops current because air is an insulator.

When current flows through a resistance, part of the supply voltage appears across that resistance. That is a voltage drop. In a simple loop of parts connected one after another, the drops across the parts add up to the supply voltage.

In a DC circuit, polarity names which side of the connection is positive and which is negative. Many radio accessories care about polarity. Reversing DC polarity can damage equipment.

Temperature can change the resistance of a conductor. In many metal conductors, resistance rises as the conductor gets hotter. A hotter wire therefore drops a little more voltage at the same current. That is one reason hot wires and hot resistors deserve attention.

## Try it

Try these before reading the feedback below.

1. A trail radio beacon produces 750 mW. Express that in watts.

:::answer
750 / 1 000 = 0.75 W.
:::

2. Express 4.7 kilohms in ohms.

:::answer
4.7 x 1 000 = 4 700 ohms.
:::

3. Convert 21 375 kHz to megahertz.

:::answer
21 375 / 1 000 = 21.375 MHz.
:::

4. Express 0.18 A in milliamperes.

:::answer
0.18 x 1 000 = 180 mA.
:::

5. Express 13.8 V in millivolts.

:::answer
13.8 x 1 000 = 13 800 mV.
:::

## Radio connection

A real station uses these conversions all the time. HF frequencies may be written as 14.230 MHz in a logging program and as 14 230 kHz in a band plan. A handheld may advertise 750 mW on low power, which is 0.75 W. A small accessory may draw 180 mA, which is 0.18 A from the battery.

Conductors and insulators are just as practical. The coax cross-section above shows the idea: each layer has a job, and if the insulation fails or a conductor touches where it should not, the circuit behaviour changes immediately.

## Common mistakes

- Moving the decimal point the wrong way. Ask: am I changing to a smaller unit or a larger unit?
- Forgetting that milli means one thousandth, not one millionth.
- Putting semiconductors such as silicon on the conductor or insulator list. They form a separate, in-between group.
- Thinking current can flow through an open path. Current needs a complete circuit.
- Confusing polarity with antenna polarization. Polarity is about positive and negative direction in a DC circuit; polarization is used later for radio waves and antennas.

## Illustration brief

Alt text: A horizontal metric-prefix ladder from giga to pico, with arrows showing when to multiply or divide by 1 000.

Description: Draw a simple ink-brush ladder with labelled steps: G, M, k, base, m, µ, p. Add a small radio dial labelled 14.230 MHz beside the MHz step and 14 230 kHz beside the kHz step. Use arrows that say "multiply by 1 000" when moving toward smaller units and "divide by 1 000" when moving toward larger units for adjacent rows through micro; label the micro-to-pico jump as x 1 000 000 or ÷ 1 000 000 because nano is skipped.

## Summary

- Metric prefixes are powers of 1 000 for the values used here.
- Large-to-small unit conversions make the number larger; small-to-large conversions make it smaller.
- Current is moving electric charge, measured in amperes.
- Resistance opposes current; conductance is its inverse.
- Conductors such as copper allow current flow; insulators such as glass, air, and porcelain resist it.
- DC polarity matters because many circuits are designed for a specific direction of connection.
