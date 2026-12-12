---
type: lesson
id: L-004-02
moduleId: M4
categoryIds:
  - B-004
title:
  en: "Transistors, FETs, and tubes"
  fr: null
covers:
  - B-004-003
  - B-004-004
  - B-004-005
objectives:
  - "Compare bipolar transistor, FET, and triode control terminals."
  - "Recognize why different active devices appear in RF circuits."
  - "Describe control of a larger current by a smaller signal."
prerequisites:
  - L-004-01
estimatedMinutes: 40
quizIds:
  - QZ-L-004-02-A
status: draft
---
# Transistors, FETs, and tubes

Diodes are mostly one-way devices. Transistors and tubes go a step farther: a signal at one terminal can control a larger current through the device. That control is what makes amplification and electronic switching possible.

This lesson compares three active-device families at a Basic exam level. They are bipolar junction transistors, field-effect transistors, and triode vacuum tubes.

You do not need to design an amplifier from scratch here. You do need to recognize terminal names, control action, and the reasons a circuit might use one family instead of another.

## Learning objectives

By the end of this lesson, you can:

- name the collector, base, and emitter of a bipolar transistor;
- distinguish NPN and PNP polarity families;
- describe how a base signal controls transistor action;
- name the gate, source, and drain of a field-effect transistor;
- explain why the FET gate is treated as a high-impedance control terminal;
- compare FET source and drain roles with bipolar emitter and collector roles; and
- identify the cathode, grid, and plate in a triode vacuum tube.

## Three active devices at a glance

Each device family in this lesson has one control terminal and one main current path. A small signal at the control terminal sets a larger current, and that larger current comes from the power supply.

| Device family | Control terminal | Main current path between | What the control does |
|---|---|---|---|
| Bipolar transistor | base | collector and emitter | a small base current controls a larger current |
| Field-effect transistor (FET) | gate | drain and source, through a channel | gate voltage widens or narrows the channel |
| Triode vacuum tube | grid | plate and cathode, through a vacuum | grid voltage controls the electron stream |

The table names the two terminals at the ends of each path, not a direction of current. The direction depends on the device type and how the circuit biases it. In typical amplifier and switch circuits, conventional current in an NPN transistor or an N-channel FET enters at the collector or drain and leaves at the emitter or source. PNP transistors and P-channel FETs are usually biased with the opposite polarities, so their current flows the other way. This is the usual arrangement, not a fixed rule: a FET channel can conduct in either direction under suitable bias. In normal triode operation, electrons travel from the heated cathode toward the plate; at cut-off, almost no current flows.

The figure shows simplified symbols for all three, with each control terminal circled. In the NPN transistor symbol, notice the small arrow on the emitter lead. The next section explains what it means.

::figure control-terminals
Alt text: Three side-by-side simplified symbols for an NPN transistor, an N-channel FET, and a triode tube, with their control terminals highlighted.
Text equivalent:
- The NPN sketch labels base, collector, and emitter, with the base control circled.
- The N-FET sketch labels gate, drain, and source, with the gate control circled.
- The triode sketch labels cathode, grid, and plate, with the grid between cathode and plate and circled.
::

## Bipolar transistors: current-controlled devices

A bipolar transistor is a semiconductor device that can amplify a small signal at low circuit voltages. The word bipolar reminds you that both electrons and holes take part in its operation. A hole is a missing-electron position in a semiconductor that behaves like a positive charge carrier.

For Basic study, focus on its terminals and behaviour.

The three electrodes are:

- emitter: sends charge carriers into the base;
- base: the thin middle layer that controls how many of those carriers get across; and
- collector: gathers most of the carriers that cross the base.

The main controlled current flows between collector and emitter. In many common explanations, a small base current controls this larger collector-emitter current. That is enough to understand why a transistor can act as an amplifier.

To amplify smoothly, the transistor needs bias. Bias means the steady DC voltages and currents that set its resting point partway between fully off and fully on. That middle range is called the active region. A small changing input at the base then produces a larger changing output in the collector circuit.

### Memory trick: transistor terminal jobs

- Helps remember: the bipolar terminal names.
- Trick: the emitter emits carriers, the base controls, and the collector collects.
- Limit: the phrase helps with names only. It does not replace polarity, bias, or datasheet checks.

### NPN and PNP polarity

The two main bipolar polarities are NPN and PNP. The letters name the three semiconductor layers. In an NPN transistor, a thin P-type base sits between two N-type layers. In a PNP transistor, a thin N-type base sits between two P-type layers.

Because the layers are reversed, the required polarities are reversed too. In a typical NPN circuit, the collector is positive compared with the emitter, and the base is driven slightly positive compared with the emitter to turn the transistor on. A PNP circuit needs the opposite polarities. A circuit designed for one type has its supply, signal, and bias directions arranged for that type, so the two are not drop-in replacements for each other.

The schematic symbol shows the difference with an arrow on the emitter lead. The arrow shows the direction of conventional current through the emitter. In an NPN symbol, the emitter arrow points out, away from the base. In a PNP symbol, it points in, toward the base. Reading the arrow helps prevent mixing the two in a real circuit.

### Memory trick: NPN arrow

- Helps remember: the NPN emitter arrow direction.
- Trick: NPN can mean "not pointing in." The NPN emitter arrow points out.
- Limit: this only helps read the symbol. It does not identify a loose transistor package without its part number or datasheet.

### In the real world: transistor as a small audio amplifier

A simple audio preamplifier receives a 12 mV microphone signal. Its transistor is biased so the base signal makes the collector current vary smoothly. The output taken from the collector circuit is a larger audio voltage with the same speech pattern.

The transistor is not changing audio into RF and it is not detecting a signal. It is amplifying because a small input variation controls a larger output variation.

## Transistor switching

A transistor can also be used as an electronic switch. In cut-off, it is treated as off because the controlled current is very small. In saturation, it is treated as on because it is driven hard enough that the output path is strongly conducting.

A switching transistor is often used to control a relay, lamp, fan, or logic signal. The base is still the control electrode in a bipolar transistor.

The circuit deliberately drives the device between off and on states. It does not keep the transistor in the smooth active region used for linear amplification.

Whether a transistor switches or amplifies, heat is a common way to destroy it. Too much current, too much voltage, poor heat sinking, or incorrect bias can raise the device temperature beyond its rating.

### Misconception: saturation is always bad

- Mistaken idea: a saturated transistor is always faulty.
- Correction: saturation is often the intended on state for a switching transistor. It is not the same as overheating.

### In the real world: relay switch with a flyback diode

A 3.3 V control pin can drive an NPN transistor through a base resistor. The transistor then switches a separate 12 V relay coil, if the relay and transistor ratings allow it.

- Given: control E = 3.3 V; base-emitter drop is about 0.7 V; base resistor = 560 ohms.
- Find: base current.
- Formula: I = resistor E / R.
- Substitute: I = (3.3 V - 0.7 V) / 560 ohms = 2.6 V / 560 ohms.
- Answer: I = 0.0046 A, or 4.6 mA.
- Sanity check: a few milliamperes is reasonable for a small control output, but the transistor datasheet still decides what load it can switch.

A relay coil is an inductor. While current flows, the coil stores energy in its magnetic field. When the transistor turns off, the coil tries to keep that current flowing and can make a voltage spike far above the 12 V supply. A flyback diode connected across a DC relay coil gives that current a safe path and helps protect the transistor.

The flyback diode faces backwards for normal operation. Its cathode connects to the positive-supply end of the coil, and its anode connects to the end that goes to the transistor. While the relay is on, the diode is reverse biased and carries no current. At switch-off, the coil voltage reverses, the diode conducts, and the stored energy dies away in the loop formed by the coil and diode.

### Faded practice: find base-resistor current

A training NPN relay switch uses a 4.5 V control signal, an assumed 0.7 V base-emitter drop, and a 1.0 kilohm base resistor.

- Given: control E = 4.5 V; base-emitter drop = 0.7 V; R = 1.0 kilohm = ___ ohms.
- Find: base current.
- Formula: I = (control E - base-emitter drop) / R.
- Complete: resistor E = 4.5 - 0.7 = ___ V; I = ___ / 1 000 = ___ A = ___ mA.
- Sanity check: is this the small control current or the relay-coil current?

Fill the gaps before checking below.

### Check your work: find base-resistor current

The resistor is 1 000 ohms and drops 3.8 V. Base current is 0.0038 A, or 3.8 mA. This does not establish the allowed coil current; the transistor, control pin, coil, and flyback protection still need suitable ratings.

### In the real world: switching a cooling fan

A microcontroller output cannot supply a station accessory fan directly. It drives a resistor connected to a transistor base instead. When the base drive is present, the collector-emitter path conducts and the fan runs. When the base drive is removed, the transistor turns off and the fan stops.

The small control signal is not doing the fan's work by itself. It is controlling current from the supply through the transistor and fan.

## Field-effect transistors: voltage-controlled channel devices

A field-effect transistor, usually shortened to FET, controls current through a channel. Its three terminals are:

- source: the terminal where carriers enter the channel;
- drain: the terminal where carriers leave the channel; and
- gate: the control terminal that changes channel conduction.

The two channel polarities are N channel and P channel. Those names describe the semiconductor channel type between source and drain. Do not mix them up with NPN and PNP, which are bipolar transistor types.

At a Basic level, the FET gate is treated as high impedance because it draws little or no steady current in normal operation. That makes FETs useful where a circuit should not load the previous stage heavily.

### Misconception: a FET gate is a low-resistance input

- Mistaken idea: the gate behaves like a low-value resistor to the source.
- Correction: at the Basic level, the gate is treated as high impedance and draws little steady current in normal operation.

### Gate control and channel current

In a junction FET, or JFET, the gate forms a junction with the channel. In normal use, that junction is reverse biased, so the gate draws almost no current. For an N-channel JFET, reverse bias means the gate is negative compared with the source.

More reverse bias narrows the channel, so channel current falls. With enough reverse bias, the channel closes completely and current almost stops; this is called cut-off. Less reverse bias opens the channel more and allows current to increase.

Other FET families, such as insulated-gate FETs (MOSFETs), use different bias details. The gate still controls the channel.

The source of a FET corresponds roughly to the emitter of a bipolar transistor. The drain corresponds roughly to the collector. The gate corresponds to the base as the control terminal, while remembering that gate current is normally much smaller.

### In the real world: high-impedance sensing

Suppose a receiver accessory samples a tuned circuit without wanting to disturb it. A FET input stage can be a good choice because its gate takes very little current. The tuned circuit sees a light load, while the FET output can drive the next stage more comfortably.

This is why the phrase high impedance is so closely associated with FET input circuits.

## Triode vacuum tubes

A triode is a vacuum tube with a cathode, one control grid, and a plate. The glass or metal envelope holds a vacuum. A heater warms the cathode so that it emits electrons. The plate attracts electrons because it is at a high positive voltage compared with the cathode.

The grid sits between the cathode and plate. It controls the electron stream.

The output current path in a triode is between cathode and plate. The control element is the grid. A small change at the grid can control a larger plate current, so a triode can amplify signals.

Vacuum tubes are larger, run hotter, and usually require higher voltages than semiconductor transistors. They still appear in some RF power amplifiers and specialist equipment. A suitable tube can handle high RF power and high voltage.

That does not make tubes automatically better. It means the device family has strengths in particular jobs.

### In the real world: why tube amplifiers need caution

A tube RF amplifier runs from a high-voltage supply, often hundreds or thousands of volts. Its filter capacitors can stay charged after the power is turned off, and that stored energy can cause a dangerous or fatal shock.

Work inside a tube amplifier is only for people trained and equipped for high voltage. If that is not you, leave the cover on and have a qualified person do the work.

Many such supplies include a bleeder resistor: a high-value resistor across the capacitors that drains the charge slowly. Do not count on it. A bleeder can fail, and draining takes time, so waiting is no proof that the capacitors are empty.

A qualified technician first isolates every power source. The technician then discharges the capacitors as the service procedure directs, using a tool with an inline current-limiting resistor rather than a screwdriver, and confirms with a meter that the voltage is gone.

For Basic study, the key point is simpler: cathode, grid, and plate identify a triode, and the grid is the control element.

### Tube and FET similarity

A FET often feels more like a tube than a bipolar transistor does. Both use an electric field at a control terminal to influence a current path.

A triode grid controls electron flow through a vacuum. A FET gate controls conduction through a semiconductor channel.

The materials are completely different, but the control analogy helps with exam-level recognition.

## Try it

1. What does an outward-pointing emitter arrow identify, and how should you use it before replacement?

:::answer
An NPN symbol in a driver circuit has its emitter arrow pointing away from the base. Use the arrow to confirm the part family and polarity before replacing it.
:::

2. A sensor node must watch a tuned circuit without drawing much current from it. Which input stage and control terminal would suit this job?

:::answer
Choose a FET input stage and explain that the gate is the light-loading control terminal.
:::

3. A relay driver pushes its transistor fully on or off. You now want a transistor stage to preserve small microphone variations. How should its operating condition change?

:::answer
Bias the transistor in its active region so the current can vary smoothly with speech. Driving it only fully on or off would lose the microphone waveform's shape.
:::

4. A high-power RF stage uses a hot glass device whose grid voltage changes the current drawn by the plate. Explain which element is doing the controlling and why high voltage caution matters.

:::answer
The grid controls current through the tube. Its high-voltage supply can cause a dangerous shock, and stored charge may remain after power is removed.
:::

5. A circuit was biased for an N-channel FET, but the parts drawer has only a P-channel device. What should you check before substitution?

:::answer
Do not assume it is a drop-in substitute; the channel type and bias polarity matter.
:::

## Radio connection

A modern transceiver may contain many bipolar transistors and FETs in oscillators, mixers, RF amplifiers, audio stages, switching circuits, and control lines. A separate high-power amplifier may contain large RF power transistors or, in some designs, vacuum tubes.

When reading a block diagram or schematic, terminal names give fast clues. Base suggests bipolar transistor control. Gate suggests FET control. Grid and plate suggest a tube. Once you know the family, you can reason about polarity, bias, input loading, and heat.

## Common mistakes

- Swapping NPN and PNP parts without checking circuit polarity.
- Calling every three-terminal semiconductor a bipolar transistor. FETs also have three terminals but use gate, source, and drain names.
- Forgetting that source and drain are the channel ends, while the gate controls the channel.
- Forgetting that tube circuits can contain dangerous high voltages even after power is removed.
- Trusting a bleeder resistor alone to make a tube amplifier safe to touch.

## Illustration brief

Alt text: Three side-by-side simplified symbols for an NPN transistor, an N-channel FET, and a triode tube, with their control terminals highlighted.

Description: Draw three ink-brush component sketches. Label the bipolar transistor terminals collector, base, and emitter, with a small arrow on the emitter. Label the FET terminals drain, gate, and source, showing the gate near a channel. Label the triode tube cathode, grid, and plate inside a glass envelope. Use a different wash or circle around base, gate, and grid to show the control terminals.

## Summary

- Bipolar transistors use collector, base, and emitter terminals.
- NPN and PNP devices require opposite circuit polarities.
- A bipolar transistor can amplify in its active region or switch between cut-off and saturation.
- A transistor can switch a relay or fan when ratings and protection parts are chosen correctly.
- A FET uses gate, source, and drain terminals; the gate controls channel conduction.
- FET gates are treated as high-impedance inputs in normal operation.
- In FET-to-bipolar comparisons, source is like emitter and drain is like collector.
- A triode tube has a cathode, one grid, and a plate inside a vacuum envelope.
- Tubes can amplify and may be chosen where high RF power or voltage handling is useful.
