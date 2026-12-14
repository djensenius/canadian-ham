---
type: lesson
id: L-003-07
moduleId: M3
categoryIds:
  - B-003
title:
  en: "Batteries, DC supplies, and ripple"
  fr: null
covers:
  - B-003-016
  - B-003-017
objectives:
  - "Identify common station battery characteristics."
  - "Select supply current capacity for transceivers."
  - "Explain how poor filtering can affect transmitted signals."
prerequisites:
  - L-003-06
  - L-003-03
  - L-005-02
estimatedMinutes: 35
quizIds:
  - QZ-L-003-07-A
status: draft
---
# Batteries, DC supplies, and ripple

A station power system has two jobs. It must deliver the right voltage and current during normal operation. It must also fail safely when something goes wrong.

A transceiver may use low-voltage DC, but that does not make the wiring harmless. Batteries and DC supplies can deliver enough current to melt insulation or start a fire if wiring is not protected.

## Learning objectives

By the end of this lesson, you can:

- identify batteries as DC sources with positive and negative terminals;
- compare rechargeable battery types for station use;
- predict how series and parallel battery connections affect voltage and capacity;
- choose a DC supply by current capability as well as voltage; and
- explain why ripple, voltage drop, and poor filtering can affect transmitted signals.

## Battery basics

A battery is a source of electromotive force, or EMF: the electrical push that drives current around a circuit, measured in volts. One terminal is positive and the other is negative, so polarity matters. A rechargeable battery is often called a storage battery because charging puts energy back into it.

Common station batteries include lead-acid, nickel-metal hydride, or NiMH, and lithium-based packs. A standard automobile starter battery is nominally 12 V. That sounds low, but it can push hundreds of amperes into a short circuit.

NiMH cells are often chosen when rechargeability matters. That does not mean they have higher voltage. A NiMH cell is typically about 1.2 V nominal, lower than a fresh alkaline cell of the same size.

Lithium-based packs can provide high capacity for their mass. They require the charger, protection, and handling specified for that chemistry. Never short-circuit a battery. Even a low-voltage battery can supply very high current into a short.

A battery is not an ideal voltage source. It has internal resistance, so its terminal voltage drops under load. The drop becomes larger with high current, cold temperature, discharged state, small wiring, or an old battery.

::figure batteries-dc-supplies-ripple
Alt text: A battery, fuse, heavy DC leads, regulated supply, and ripple waveform show how station power reaches a transceiver.
Text equivalent:
- DC source feeds a + fuse near the source, then heavy leads to the radio.
- Insets show good regulation and ripple hum.
- Battery mini-icons are labelled series and parallel.
::



### In the real world: voltage sag on transmit

A portable radio receives normally from a battery pack, but the display dims when transmitting.

- The transmitter draws much more current than the receiver.
- Internal resistance and lead resistance cause a larger voltage drop at higher current.
- First check battery charge state, connector condition, wire size, and current rating.

Turning up RF power would increase current draw and can make the symptom worse.

## Capacity, series, and parallel connections

Battery capacity is commonly described in ampere-hours. It is a planning number, not a guarantee that every load gets the same runtime. If the load current exceeds the rating conditions, the battery may discharge faster than the simple label suggests.

Series connection adds voltage, but the ampere-hour capacity stays the same as one battery, because the same current flows through every battery in the string. Parallel connection keeps voltage the same and adds ampere-hour capacity, because each battery supplies part of the current. Connect batteries in parallel only when they are properly matched and protected.

Text formulas:

- Series: `V_total = V1 + V2 + ...`; ampere-hour capacity stays the same as one matched battery.
- Parallel: voltage stays the same; `Ah_total = Ah1 + Ah2 + ...` for safely matched parallel batteries.

### Worked example: four cells for a portable accessory

A small accessory can use four 1.5 V cells in series.

- Given: four cells; each cell = 1.5 V; cell capacity = 2.0 Ah.
- Find: pack voltage and capacity.
- Formula: series voltages add; ampere-hour capacity stays the same as one cell.
- Substitute: voltage = 1.5 V + 1.5 V + 1.5 V + 1.5 V.
- Answer: voltage = 6.0 V at 2.0 Ah; energy = 6.0 V x 2.0 Ah = 12 Wh.
- Sanity check: series wiring raises voltage, not ampere-hour capacity.

Use only battery holders and chargers meant for the cell type.

### Faded practice: combine matched cells in series

An approved holder uses six matched 1.2 V, 2.5 Ah cells in series for an accessory designed for that pack.

- Given: six cells; each = 1.2 V at 2.5 Ah.
- Find: pack voltage and ampere-hour capacity.
- Formula: series voltages add; ampere-hour capacity stays the same as one cell.
- Complete: pack E = 6 x 1.2 V = ___ V; capacity = ___ Ah.
- Sanity check: did you add voltage without also adding ampere-hours?

Fill the gaps before checking below.

### Check your work: combine matched cells in series

The series pack is 7.2 V at 2.5 Ah. The same string current passes through every cell; series wiring does not add their ampere-hour ratings.

### Worked example: approved parallel battery packs

Two matched 6 V, 10 Ah packs are connected in parallel with an approved combiner.

- Given: two matched packs; each pack = 6 V at 10 Ah.
- Find: combined voltage and capacity.
- Formula: parallel voltage stays the same; capacities add.
- Substitute: capacity = 10 Ah + 10 Ah.
- Answer: result = 6 V at 20 Ah; energy = 6 V x 20 Ah = 120 Wh.
- Sanity check: parallel wiring raises capacity, not voltage.

Only connect batteries in ways approved for their chemistry and protection system. Do not improvise lithium charging or paralleling.

### Faded practice: combine approved parallel packs

An approved combiner connects two matched 12.8 V, 6 Ah packs in parallel. The protection system permits this arrangement.

- Given: two matched packs; each = 12.8 V at 6 Ah.
- Find: combined voltage and capacity.
- Formula: parallel voltage stays the same; capacities add.
- Complete: pack E = ___ V; capacity = 6 Ah + ___ Ah = ___ Ah.
- Sanity check: which rating increases in parallel?

Fill the gaps before checking below.

### Check your work: combine approved parallel packs

The result is 12.8 V at 12 Ah. Capacity increases, not voltage. This assumes compatible packs, protection, and a manufacturer-approved connection.

## Station DC supplies

Many amateur transceivers are designed for nominal low-voltage DC from a regulated supply. Current capability is one of the most important supply ratings. The supply must handle transmit current without dropping below the radio's voltage requirement.

Canadian homes commonly provide nominal 120 V and 240 V AC power. A station DC supply converts mains AC to the DC voltage required by the radio.

A linear supply is usually heavier and less efficient than a switching supply. It may produce less RF noise. A switching supply is usually smaller, lighter, and more efficient. It can create RF noise if poorly designed, faulty, or installed without attention to filtering and layout.

A simple supply often has a transformer, rectifier, and filter capacitor. Ripple is the small leftover AC variation riding on the DC output, repeating at the mains frequency or twice it. Poor filtering or regulation can let that ripple into the transmitter. In CW, varying voltage can contribute to chirp. In voice, ripple can appear as low-frequency hum on the transmitted signal.

### Worked example: charger labels and radio supplies

A charger may say 9.0 V at 3.0 A. That is a 27 W charger, because P = I x E = 3.0 A x 9.0 V = 27 W.

A typical mobile transceiver needs a different kind of supply. If the manual lists 13.8 V DC and 19 A transmit current, the whole-radio supply draw is:

- Given: E = 13.8 V; I = 19 A.
- Find: DC input power to the whole radio.
- Formula: P = I x E.
- Substitute: P = 19 A x 13.8 V.
- Answer: P = 262.2 W.
- Sanity check: this is power drawn by the whole radio, including the receiver, display, and other circuits. It is not the same as the DC input to the transmitter's final RF stage, which is the stage that supplies RF energy to the antenna.

Canadian power limits are not stated as whole-radio supply draw. The Basic limit can be expressed either as DC input power to the transmitter's final RF stage or as RF output power measured into a matched load; L-001-04 covers the values. A 262.2 W whole-radio figure is neither of those quantities, so it does not by itself show that the radio exceeds any limit. Follow the radio manual for supply current and fuse ratings.

### Faded practice: read a DC input budget

A radio and its accessories draw 16 A from a 13.6 V supply during a stated bench test.

- Given: E = 13.6 V; I = 16 A.
- Find: whole-station DC input power for that test.
- Formula: P = I x E.
- Complete: P = ___ A x 13.6 V = ___ W.
- Sanity check: is this RF output power, or electrical power supplied to the equipment?

Fill the gaps before checking below.

### Check your work: read a DC input budget

16 x 13.6 = 217.6 W of DC input to the stated equipment. It is not an RF-output reading or a measurement of input to the final RF stage alone. Follow the equipment manual for supply and fuse selection.

### In the real world: choosing current headroom

A transceiver manual lists a transmit current draw of 19 A on high power. Two supplies are available: 18 A continuous and 28 A continuous at the required voltage.

- The 18 A unit is below the listed transmit current, so it is not the right choice.
- The 28 A unit has headroom for transmit peaks and normal accessory loads.
- The voltage still must match the radio's requirement.
- The supply and wiring must be fused correctly.

### Memory trick: P over I E

- Helps remember: P = I x E, I = P / E, and E = P / I.
- Trick: put P above I and E. Cover the unknown.
- Limit: this simple aid fits DC station-supply examples. AC circuits with reactance need more care.

## DC wiring, voltage drop, and fuses

Current through a wire causes voltage drop. Long leads and small wire increase the drop. Heavy-gauge wire reduces it. In American wire gauge numbering, a higher gauge number means a thinner wire. For a voltage-drop limit, choose the thinnest wire that still meets the limit; a heavier wire may work but may not be the minimum needed.

Fuses protect wiring and equipment from excessive current and heating. A fuse near the source protects the length of wire that follows it. In a vehicle installation, fuse the positive lead near the battery. If that lead chafes through its insulation and touches the vehicle body, it shorts straight to the battery's negative side through the body. A fuse at the battery end opens and protects the whole lead; a fuse only at the radio end would leave the long lead unprotected and able to overheat and start a fire.

A fuse is not shock protection for the operator. Use separate personal-safety habits: de-energize equipment, avoid live mains work unless qualified, and keep RF conductors away from people.

### In the real world: source fuse for a field battery

A field station uses a battery box feeding a radio through 2.5 m of positive lead and 2.5 m of negative lead. The radio manual specifies a 15 A fuse in the DC lead.

The battery is the high-current source. Put the specified 15 A fuse near the battery end of the positive lead, then run the protected lead to the radio. A fuse only at the radio end would leave the long battery lead less protected.

Use the fuse value and cable supplied or specified by the manufacturer unless a qualified design says otherwise.

### Worked example: checking wire drop

A mobile radio draws 17 A on transmit. The battery connection is 2.4 m away one way. Cable data says the wire drops 0.06 V per metre at that current.

- Given: one-way length = 2.4 m; round trip = 2 x 2.4 m = 4.8 m; drop = 0.06 V per metre.
- Find: total voltage drop.
- Formula: total drop = round-trip length x drop per metre.
- Substitute: total drop = 4.8 m x 0.06 V per metre.
- Answer: total drop = 0.288 V.
- Sanity check: that is below a 0.4 V design limit for this original example.

Use cable data for the actual wire and current, and include both positive and negative lead lengths. If a table lists several gauges that meet the drop limit, the minimum acceptable gauge is the thinnest one that still passes, not the heaviest cable in the table.

### Faded practice: count both DC leads

A field radio is 3.2 m from its battery. At the planned current, each metre of the chosen wire drops 0.03 V. The exercise limit is 0.25 V.

- Given: one-way length = 3.2 m; drop = 0.03 V per metre.
- Find: total drop through the positive and return leads.
- Formula: round trip = 2 x one-way length; drop = round trip x drop per metre.
- Complete: round trip = ___ m; drop = ___ m x 0.03 V per metre = ___ V.
- Sanity check: does your result fit the exercise limit?

Fill the gaps before checking below.

### Check your work: count both DC leads

The round trip is 6.4 m. Total drop is 6.4 x 0.03 = 0.192 V, below 0.25 V. Counting only the outgoing lead would understate the loss.

## Try it

1. A radio needs at least 11.8 V at its input during transmit. The field battery is 12.4 V under load. The round-trip lead resistance is 0.035 ohms, and transmit current is 8 A. Will the radio see enough voltage?

:::answer
The lead drop is 8 A x 0.035 ohms = 0.28 V, so the radio sees about 12.12 V. That is above 11.8 V, so yes, it has enough.
:::

2. A four-cell AA holder changes from fresh alkaline cells to NiMH cells. What voltage change should you expect before checking the manual?

:::answer
Nominal voltage falls from about 6.0 V to about 4.8 V.
:::

3. Two matched 10.8 V, 7 Ah packs are placed in series for an approved equipment test. What is the result?

:::answer
Voltage adds to 21.6 V, while capacity remains 7 Ah.
:::

4. The same two packs are placed in parallel using a manufacturer-approved combiner. What is the result?

:::answer
Voltage remains 10.8 V, while capacity adds to 14 Ah.
:::

5. A 2.0 m one-way DC run uses cable data of 0.04 V per metre at the planned current. Is the round-trip drop below a 0.20 V target?

:::answer
Round-trip length is 4.0 m, so the drop is 0.16 V.
:::

## Radio connection

Power problems often look like radio problems. Chirp, hum, resets on transmit, and distorted audio can start with voltage sag, ripple, undersized wire, or an overloaded supply. Before blaming propagation or antennas, check the DC path from source to radio.

## Common mistakes

- Treating low voltage as automatically harmless.
- Connecting lithium packs without the correct protection and charging method.
- Reading ampere-hours as if runtime were guaranteed at any current.
- Choosing a supply by voltage alone and ignoring current capacity.
- Assuming a small switching supply is quiet just because it powers the radio.
- Placing the only fuse at the radio end of a long battery lead.
- Treating the radio's RF output power as a fuse-size calculation.

## Illustration brief

Alt text: A battery, fuse, heavy DC leads, regulated supply, and ripple waveform show how station power reaches a transceiver.

Description: Draw an original station-power sketch. Show a battery or DC supply feeding a fuse close to the source, then heavy positive and negative leads to a transceiver. Add a small inset of a smooth DC line labelled "good regulation" and a wavy line labelled "ripple can cause hum or chirp." Include separate mini-icons for series and parallel battery connections.

## Summary

- Batteries provide DC EMF and have polarity; rechargeable batteries are storage batteries.
- Internal resistance causes terminal voltage to drop under load.
- Series battery connections add voltage; parallel connections add ampere-hour capacity when safely matched.
- Select station power supplies by voltage, current capability, noise behaviour, and safe installation.
- Charger power labels use P = I x E, but radio supplies must meet the radio manual's voltage, current, and fuse requirements.
- Ripple, undersized wire, and missing source fuses can create signal-quality and fire hazards.
- In wire-gauge numbering, higher numbers mean thinner wire; choose the thinnest gauge that still meets the voltage-drop limit.
