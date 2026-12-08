# Original Basic formula and reference study aid

Study aid for Canadian Ham practice only; do not use it during the Basic exam. Basic exams are closed book, and the ISED-approved reference sheet is the only reference material that may be used while writing.

## Ohm's law

| Find | Formula |
|---|---|
| Voltage | E = I x R |
| Current | I = E / R |
| Resistance | R = E / I |

E is voltage in volts (V), I is current in amperes (A), and R is resistance in ohms. Use volts, amperes, and ohms together. Convert milliamperes to amperes, or kilohms to ohms, before calculating (see Metric prefixes): for example, 35 mA = 0.035 A and 4.7 kilohms = 4 700 ohms.

Use these forms for resistance in DC circuits and in AC circuits that contain only resistance. For AC, use the same kind of value, such as RMS, for both E and I.

## Power

| Find | Formula |
|---|---|
| Power | P = I x E |
| Current | I = P / E |
| Voltage | E = P / I |

P is power in watts (W). Power is in watts when current is in amperes and voltage is in volts. Convert milliwatts or kilowatts to watts first.

For AC with a purely resistive load, use RMS (root mean square) voltage and RMS current; P = I x E then gives the average power in watts. Do not use peak values: for a sine wave, peak voltage x peak current is twice the average power. A load with reactance, such as a coil or capacitor, needs more care.

## Series and parallel resistance

| Circuit | Formula or rule |
|---|---|
| Series resistors | Rt = R1 + R2 + R3 ... + Rn |
| Parallel resistors | 1 / Rt = 1 / R1 + 1 / R2 + 1 / R3 ... + 1 / Rn |
| Equal-value parallel resistors | Rt = R / number of equal branches |
| Two resistors in parallel | Rt = (R1 x R2) / (R1 + R2) |

Rt is the total resistance. R1, R2, and so on are the individual resistors; in the equal-value row, R is the value of one branch.

The parallel formula gives 1 / Rt, not Rt. Add the reciprocals, then take the reciprocal of that sum to get Rt. The two-resistor shortcut works for exactly two resistors; for three or more, use the reciprocal formula or combine two at a time.

Check your answer when there are two or more resistors and each has a resistance greater than zero: series total resistance is greater than any one resistor, and parallel total resistance is less than the smallest branch resistance. These checks need both conditions: one resistor alone gives Rt equal to that resistor, and a zero-ohm branch (a short) makes the parallel total zero.

## Decibel power shortcuts

| Change | Power ratio |
|---:|---:|
| +3 dB | roughly 2x |
| -3 dB | roughly 1/2 |
| +10 dB | roughly 10x |
| -10 dB | roughly 1/10 |

A dB value compares two power levels. A 10 dB change is exactly 10 times or 1/10 the power; a 3 dB change is about 2 times or 1/2 (more exactly 1.995 or 0.501).

Add dB changes before converting to a power ratio. Each 10 dB step multiplies or divides power by exactly 10; each 3 dB step roughly doubles or halves it. Because 3 dB is not exactly 2 times, the small error grows with each added 3 dB step, so treat those results as estimates. For example, +6 dB = +3 dB + 3 dB, so the power is roughly 2 x 2 = 4 times (more exactly 3.98).

This table is for power ratios only. Voltage follows a different rule: across the same resistance, doubling the voltage is about +6 dB.

## Wavelength and dipole length

| Estimate | Formula |
|---|---|
| Free-space wavelength | λ(m) = 300 / f(MHz) |
| Practical half-wave dipole starting length | length(m) ≈ 143 / f(MHz) |

λ (lambda) is wavelength in metres and f is frequency in megahertz. Convert kHz or GHz to MHz first.

300 / f uses the speed of radio waves in free space, rounded to 300 000 000 m/s.

143 / f is the total end-to-end length of a half-wave wire dipole, not the length of each leg. Each leg of a centre-fed dipole is about half that total. It is a starting length, about 5% shorter than half the free-space wavelength (150 / f); trim the antenna to resonance after installing it.

Higher frequency means shorter wavelength. Lengthening a wire antenna lowers its resonant frequency; shortening raises it.

## Metric prefixes

| Prefix | Symbol | Meaning |
|---|---:|---:|
| giga | G | x 1 000 000 000 |
| mega | M | x 1 000 000 |
| kilo | k | x 1 000 |
| base unit | — | x 1 |
| milli | m | x 0.001 |
| micro | µ | x 0.000 001 |
| pico | p | x 0.000 000 000 001 |

Symbols are case-sensitive: capital M is mega (x 1 000 000), and lowercase m is milli (x 0.001).

Each step in this table is a factor of 1 000, except the step from micro to pico, which is a factor of 1 000 000 because this table skips nano.

When changing to a smaller unit, the number gets larger. When changing to a larger unit, the number gets smaller.

## Four-band resistor colour code

| Colour | Digit (bands 1 and 2) | Multiplier (band 3) | Tolerance (band 4) |
|---|---:|---:|---:|
| black | 0 | x 1 | — |
| brown | 1 | x 10 | ±1% |
| red | 2 | x 100 | ±2% |
| orange | 3 | x 1 000 | — |
| yellow | 4 | x 10 000 | — |
| green | 5 | x 100 000 | ±0.5% |
| blue | 6 | x 1 000 000 | ±0.25% |
| violet | 7 | x 10 000 000 | ±0.1% |
| grey | 8 | x 100 000 000 | ±0.05% |
| white | 9 | x 1 000 000 000 | — |
| gold | — | x 0.1 | ±5% |
| silver | — | x 0.01 | ±10% |

For a common four-band resistor, read two digit bands, then the multiplier band, then the tolerance band. Start from the end where the value bands begin; the tolerance band is often spaced apart at the other end. Gold and silver are not digits, so a gold or silver band at the start means the resistor is reversed.

The two digits make a two-digit number. Multiply it by the multiplier to get the nominal value in ohms. The tolerance band does not change the nominal value; it gives the allowed variation from that value. For example, red, violet, orange, gold is 27 x 1 000 = 27 000 ohms (27 kilohms) ±5%, so the actual value may be from 25 650 to 28 350 ohms.

No separate tolerance band means ±20%.
