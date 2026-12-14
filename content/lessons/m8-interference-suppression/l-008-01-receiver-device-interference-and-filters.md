---
type: lesson
id: L-008-01
moduleId: M8
categoryIds:
  - B-008
title:
  en: "Receiver and device interference, with filters"
  fr: null
covers:
  - B-008-001
  - B-008-002
  - B-008-005
objectives:
  - "Identify clues that point to receiver overload, desensitization, intermodulation, or audio rectification."
  - "Choose first-line receiver-side and device-side cures such as input filters, ferrite chokes, lead shortening, and common-mode chokes."
  - "Select low-pass, high-pass, band-pass, band-reject, and notch filter roles."
prerequisites:
  - L-003-01
  - L-003-05
  - L-004-01
  - L-005-05
estimatedMinutes: 45
quizIds:
  - QZ-L-008-01-A
status: draft
---
# Receiver and device interference, with filters

Interference work starts with diagnosis, not blame. A clean amateur signal can still upset a nearby receiver or audio device. The first skill is to decide which of three problems you are facing: an overloaded receiver, audio rectification in another device, or a noise path that needs filtering.

This lesson follows that order. First you collect clues. Then you look at receiver overload, audio rectification, and the cures for each: ferrite chokes, common-mode chokes, and filters. It ends with a triage table and a calm way to work with neighbours.

This lesson handles receiver-side and device-side problems. The next lesson handles transmitter-side faults that must be fixed before operating again.

## Learning objectives

By the end of this lesson, you can:

- identify clues that point to front-end overload or desensitization;
- explain why strong RF can become audible in ordinary audio equipment;
- choose first-line cures such as receiver filtering, ferrite chokes, lead shortening, and common-mode chokes;
- choose filter families by what they pass and what they reject; and
- use a neighbourly troubleshooting process that records evidence without escalating the situation.

## Troubleshooting mindset

Begin by asking what changed, where the interference is heard, and whether it follows your transmissions. Do not assume that every complaint proves a transmitter defect. Also do not assume the other device is automatically at fault.

Each observation below is a clue, not proof. It tells you which test to run next. Use several clues together before deciding where the problem is.

| Observation | What it suggests | What it does not prove |
|---|---|---|
| Similar trouble on several amateur bands you use | A strong signal is probably overloading the affected receiver | Overload for certain, or that your transmitter is clean on every band |
| Trouble on only one or two channels, and only on one amateur band | Check for a frequency relationship, such as a harmonic (next lesson) | A harmonic: overload can also be worse on one band |
| A high-pass or band-pass filter at the affected receiver's input clears the trouble | Unwanted energy from outside the receiver's band was the cause, as in overload | That no other path exists |
| The device's volume control does not change the interference | RF is detected after the volume control, or in a stage that bypasses it, such as a downstream amplifier input | Which lead or junction is doing the detecting |
| Distorted speech during SSB, or clicks or hum during CW | Audio rectification in the affected device | That your transmitted audio is dirty |
| The symptom fades smoothly as you reduce power | The strength of your signal at the device matters | Whether the receiver or your transmitter needs the cure |
| Moving, shortening, or adding ferrite to a lead changes the symptom | That lead is part of the pickup path | That it is the only path |

A dummy-load test is also useful. A dummy load is a resistor, usually in a shielded case, that absorbs transmitter power in place of an antenna. If the symptom disappears when you transmit into it, the trouble was probably caused by the field your antenna radiates. If the symptom remains, look for a closer path, such as power wiring or the radio itself. A dummy load greatly reduces radiation, but it does not guarantee zero: the radio, its cables, and the load can still leak a little RF.

Use low power and short transmissions for every test. Do not make tests that create new interference.

### In the real world: chargers, LED bulbs, and solar inverters

Not every noise source is an amateur transmitter. Switch-mode phone chargers, LED bulbs, computer supplies, and solar inverters can make RF noise when their internal switching circuits or wiring radiate energy.

A practical first step is to change one thing at a time. Unplug the charger or turn off the lamp. Shut down a solar inverter only with its owner's permission, using the manufacturer's normal shutdown steps; never open it. If the noise vanishes, you have found a likely source to filter, replace, repair, or move. If you change two things at once, you cannot tell which change helped.

## Receiver overload and desensitization

A receiver front end is the input section that first selects and amplifies signals before later stages do more filtering and detection. It is designed for weak signals. A very strong nearby signal can drive it outside its normal range even when that signal is off-channel, that is, not on the frequency you are tuned to.

Receiver overload is the general name for this problem. The cause is too much signal at the receiver input, not a fault in the strong signal. It is common when stations share a site, or when two radios end up close together.

An overloaded front end can show three main effects:

- desensitization: the desired signal seems to fade or disappear;
- broad trouble: many tuned frequencies show noise or distortion while the strong signal is present; and
- intermodulation: two strong signals mix and produce a false signal on the frequency you want.

Desensitization means the receiver becomes less sensitive because a strong signal uses up the front end's headroom, or margin before overload. Intermodulation means signals mix in a non-linear stage and create new sum-and-difference products. A non-linear stage is one whose output is not a scaled copy of its input. The mixing can happen inside the receiver. It can also happen at an external junction such as corroded metalwork, a poor connection, or equipment near a transmitter site.

Overload often looks similar whichever amateur band the strong signal uses, because the cause is signal strength rather than an exact frequency. That is a useful contrast with harmonics, which affect only frequencies that line up with a multiple. It is not a reliable test on its own, though. How much RF reaches the device, and how well its own input filtering rejects it, both change with frequency, so overload can be much worse on one band than another.

Use band switching as one clue among several. A matching harmonic calculation, a symptom that moves when you retune, or a receiver-input filter that clears the trouble give stronger evidence.

A small handheld receiver can behave differently after it is connected to a rooftop or mast antenna. The better antenna may deliver several strong off-channel signals to a broad front end, so the receiver creates a false mix on the channel you wanted to hear.

Simple intermodulation checks use sums and differences. Two signals at frequencies f1 and f2 can create products such as f1 + f2, |f1 - f2|, 2 x f1 - f2, or 2 x f2 - f1. Products such as 2 x f2 - f1 are called third-order products because the multipliers add to 3 (2 + 1). They are a common worry because they can land close to the original signals. For example, a 104.3 MHz FM broadcast signal and an 18.1 MHz HF signal can mix to 104.3 - 18.1 = 86.2 MHz, inside a VHF receiver's tuning range. The arithmetic suggests what to test; it does not prove which device is non-linear.

### In the real world: overload clue

A club sets up two temporary stations at opposite ends of a park shelter. One station is receiving a weak beacon on a small VHF receiver. Each time the other station transmits nearby on a different VHF channel, the beacon disappears under a rushing sound.

The first station should not immediately accuse the transmitter of generating harmonics. The symptom follows a strong nearby signal and affects a weak desired signal. Add separation, reduce unnecessary gain, and try a suitable receive filter at the affected receiver. Use attenuation only as a fallback, because it weakens the wanted signal too.

### Worked example: intermod clue

At a sailing-club event, a VHF receiver monitors a weak safety channel on 156.8 MHz. It hears a false tone only when two nearby service transmitters are active. One transmitter is at 151.4 MHz, and the other is at 154.1 MHz.

- Given: f1 = 151.4 MHz; f2 = 154.1 MHz; monitored frequency = 156.8 MHz.
- Find: whether a third-order product could land on the monitored frequency.
- Formula: product = 2 x f2 - f1.
- Substitute: product = 2 x 154.1 - 151.4.
- Answer: product = 156.8 MHz.
- Sanity check: the number matches the false signal, so receiver intermodulation is plausible.

The cure is often more separation, less unnecessary gain, or a suitable filter at the receiver input. An RF attenuator can be a fallback test, but it also reduces the wanted signal. The arithmetic does not show that either service transmitter is faulty, so the work starts at the affected receiver.

### Faded practice: finish an intermodulation test

Use an arithmetic clue to plan a controlled receiver test, not to assign blame.

- Given: f1 = 149.7 MHz; f2 = 152.6 MHz.
- Find: a possible third-order product at 2 x f2 - f1.
- Formula: product = 2 x f2 - f1.
- Complete: product = 2 x ___ - 149.7 = ___ MHz.
- Sanity check: Does a frequency match prove where the non-linear mixing occurred?

Fill the gaps before checking below.

### Check your work: finish an intermodulation test

Product = 305.2 - 149.7 = 155.5 MHz. A matching false signal supports further tests, but the mixing junction could be in the receiver or elsewhere. Test filtering and separation without creating interference.

## Filters at the affected receiver

A filter passes some frequencies and attenuates, or weakens, others. To cure overload, it must sit where the unwanted energy enters the affected device, ahead of the stage that overloads. The full filter family comes later in this lesson; two members matter here.

- A high-pass filter passes frequencies above a chosen point and weakens lower ones. If an FM or television receiver is overloaded by HF energy, a high-pass filter at that receiver's input keeps the lower-frequency HF out while the wanted VHF or UHF signal passes.
- A band-pass filter passes only a chosen range. If a VHF receiver is upset by nearby services outside the band it should hear, a band-pass filter for that band may help.

An attenuator can also reduce overload, but it weakens wanted signals too. When the unwanted frequency is well separated from the wanted one, treat a suitable input filter as the first cure and the attenuator as a fallback.

A narrow intermediate-frequency (IF) filter inside the receiver cannot do this job. It sharpens selectivity after the front end, but by then the front end has already been driven non-linear. Put the cure before the overloaded stage.

## Audio rectification

Audio rectification happens when RF is picked up by wiring and detected by a non-linear junction in equipment that was never meant to be a radio. To rectify is to let current flow mostly one way. A junction that does this turns the changing strength of your RF signal into an audio-rate signal, much as a simple radio detector does.

Oxidized connectors, semiconductor input circuits, powered-speaker amplifiers, telephone accessories, intercoms, and computer speakers can all behave like crude detectors when enough RF is present. The device may contain no radio circuits at all.

The clues are different from ordinary receiver tuning:

- the sound may be present even when the device is not tuned to a radio station;
- a broadcast receiver or audio device may seem to hear the amateur transmission across the entire dial because RF is detected after it enters;
- the volume control may not change the interference because detection occurs after the volume control or in a stage that bypasses it, such as an amplifier input or speaker lead;
- SSB may sound like muffled or distorted speech; and
- CW may sound like clicks, buzzes, or on-and-off hum because the carrier is keyed.

These clues point toward rectification, but they do not show which lead or junction is doing the detecting. Test one path at a time.

If clean amateur transmissions are being detected by a telephone set or accessory, use an external telephone RFI filter at the phone end of the line. Keep the cure reversible unless a qualified person has permission to work inside equipment.

### In the real world: powered-speaker pickup

A temporary classroom station uses a compact end-fed antenna outside a window. During voice transmissions, powered computer speakers on the table produce raspy syllables. The symptom is strongest when a spare 3 m audio extension is plugged in. It nearly disappears when that extension is removed.

Good first steps are to keep the audio lead short, route it away from the antenna lead, and add ferrite turns close to the powered-speaker input. Shorter leads usually make poorer pickup antennas. A common-mode choke on the station feedline, covered later in this lesson, is a second test. If it changes the symptom, RF current on the outside of the feedline was part of the coupling.

### Misconception: every speaker complaint means dirty transmit audio

- Mistaken idea: if a speaker makes distorted words, the transmitter must be overmodulated.
- Correction: overmodulation is a real transmitter fault when a transmitter is driven beyond its clean modulation range. It is not the first diagnosis for audio rectification. The speaker lead or amplifier input may be detecting RF. Test lead length, ferrites, routing, and dummy-load operation before blaming modulation.

## Ferrite chokes and bypass capacitors

Ferrites only make sense once you know the two ways current can travel on a cable.

- Differential-mode current flows out on one conductor and back on the other, in opposite directions. The wanted audio, DC, or data signal travels this way, but unwanted noise can travel this way too.
- Common-mode current flows the same way on all the conductors together, or on the outside of a coax shield. RF picked up by a lead acting as an antenna usually travels this way.

In this lesson, a ferrite choke means the whole cable passes through or around ferrite. The ferrite adds high RF impedance to common-mode current. Part of that impedance is inductive reactance, and part is resistive loss that turns the unwanted RF into a little heat. The wanted differential current has equal and opposite currents inside the core, so their effects cancel and the ferrite leaves it mostly unchanged.

Ferrite chokes are standard cures when RF rides into equipment on speaker leads, intercom wiring, telephone cords, computer audio cables, and power leads. Shortening extra lead length also helps, because a shorter wire is a poorer pickup antenna.

To get the most from a ferrite:

- put it close to the affected device, so the lead cannot act as an antenna after the choke;
- pass the cable through or around the core several times, because more turns increase the choking effect; and
- choose a ferrite material made for the interfering frequency range, because one material does not work equally well at every frequency.

That limit matters. A snap-on ferrite is not a cure for every noisy charger, LED driver, or solar inverter. If the unwanted energy is differential noise inside the power leads, a proper line filter, better supply, repair, or equipment replacement may be needed.

A bypass capacitor gives unwanted RF a low-impedance path to the equipment chassis or circuit common, the shared return point for that circuit, while blocking direct current. In interference suppression, a small capacitor is often placed at an input or across a noisy contact so RF is shunted before it reaches a sensitive stage.

Use parts and installation methods appropriate to the voltage, safety rules, and equipment design. Never add your own capacitors or other parts to mains wiring; use a commercially made, mains-rated filter with a recognized safety certification mark. Do not modify someone else's equipment internally unless you are qualified and have permission. Many practical cures are external plug-in filters, snap-on ferrites, cable routing changes, and station-side common-mode control.

## Common-mode current and station cures

Common-mode current can make feedlines, microphone leads, power leads, and speaker cables act as unwanted antennas. The ferrites above treat this at the affected device. A common-mode choke treats it at your station, on the transmission line itself.

A common-mode choke for coax is usually several turns of the feedline through ferrite cores, or a string of ferrite sleeves over it. It impedes RF current flowing on the outside of the shield. The wanted signal travels inside the coax as differential current and passes normally. This is especially useful with unbalanced or off-centre-fed antennas, where the feedline can become part of the radiating system and carry RF into the shack.

Good station bonding, a sensible feedline route, and keeping audio and control cables away from the antenna field also reduce pickup.

## Filter vocabulary

A filter is described by what it passes and what it attenuates.

| Filter type | Main action | Common interference use |
|---|---|---|
| Low-pass | Passes lower frequencies and attenuates higher frequencies | Keep higher-frequency RF noise out of equipment or reduce higher-frequency energy before a receiver input |
| High-pass | Passes higher frequencies and attenuates lower frequencies | Keep HF energy out of a VHF/UHF television or receiver input |
| Band-pass | Passes a selected range and attenuates frequencies above and below it | Protect a receiver at a multi-station event by admitting only its assigned band |
| Band-reject | Attenuates a range and passes frequencies outside that range | Remove a strong service or broadcast band while receiving on nearby lower and higher ranges |
| Notch | Attenuates one narrow frequency and passes most others | Reduce a single strong carrier close to the desired signal |

::figure filter-response-sketches
Alt text: Frequency-response sketches for low-pass, high-pass, band-pass, band-reject, and notch filters.
Text equivalent:
- Low-pass sketch: pass is on the left side of the graph and attenuation is on the right.
- High-pass sketch: attenuation is on the left side and pass is on the right.
- Band-pass sketch: pass is a raised middle band, with attenuation on both sides.
- Band-reject sketch: pass is on both sides, with a wide middle band attenuated.
- Notch sketch: pass is on both sides, with one narrow tone attenuated.
::

The cut-off frequency is the boundary region where a low-pass or high-pass filter changes from mostly passing to mostly attenuating. Real filters do not switch instantly; they transition over a range.

### Memory trick: pass names say what gets through

- Helps remember: low-pass, high-pass, and band-pass names describe the wanted frequencies that pass.
- Trick: read the name as a sentence: low-pass passes lows, high-pass passes highs, band-pass passes a band.
- Limit: the name does not tell you the cut-off frequency, power rating, impedance, or where to install it. Band-reject and notch names work the other way: they name what is removed.

## Low-pass filters

A low-pass filter passes frequencies below its cut-off and attenuates frequencies above it. It has three common jobs:

- at a receiver input, it keeps strong higher-frequency signals out of a receiver meant for lower frequencies;
- in an AC line filter for station equipment, it passes the very low power-line frequency while attenuating RF noise; and
- at a transmitter output, a filter chosen to pass the whole operating band reduces harmonics that fall in its stopband, well above its cut-off, as the next lesson explains.

### In the real world: low-pass choice

A workshop receiver is meant to monitor a 3.6 MHz amateur net, but it sits beside a test rack with a 24 MHz clock oscillator. When the rack is on, the receiver front end overloads even though the wanted net is far lower in frequency.

A low-pass filter ahead of the receiver with a cut-off above 3.6 MHz and well below 24 MHz can pass the net while reducing the clock energy. Choose the cut-off so the desired signals are passed and the unwanted higher-frequency energy is reduced.

### In the real world: noisy LED lamp

A desk receiver hears a buzz whenever a nearby LED lamp is on. The buzz is strongest below 10 MHz and drops when the lamp is unplugged.

A ferrite on the lamp lead may reduce common-mode RF on the cord. A mains-rated AC line filter is a low-pass filter in this job: it passes power-line frequency and attenuates RF noise. If used, it belongs in the noisy lamp's power path or at the affected equipment's power input, according to the filter design. If the lamp itself is poorly designed or failing, replacing it may be safer and more effective than adding parts around it.

## High-pass filters

A high-pass filter passes frequencies above its cut-off and attenuates frequencies below it. As shown earlier, it is the usual first cure when an HF station overloads a receiver meant for much higher frequencies, such as an FM or television set. At that receiver's input, it rejects the lower-frequency amateur energy before the front end is driven non-linear.

Do not put a high-pass filter in the HF transmitter line if the goal is to transmit HF. That would attenuate the wanted signal. Filter placement must match the symptom.

## Band-pass, band-reject, and notch filters

A band-pass filter admits a planned range and rejects energy outside that range. It is useful when several stations operate close together, such as a club exercise where each receiver should hear only its assigned band.

A band-reject filter, sometimes called a band-stop filter, rejects a wider range while passing frequencies below and above it. Use it when one strong band is the problem and you still need to hear on both sides of that range.

A notch filter is narrower. It is aimed at a single interfering frequency or a very small slice of spectrum. It can be effective against one steady carrier close to the desired signal, but it will not remove a whole band of strong signals.

### In the real world: choosing the range

A station wants to monitor 5.4 MHz and 7.8 MHz, but a very strong utility transmitter around 6.6 MHz overloads the receiver. A band-reject filter centred on the utility transmitter range is a better fit than a simple low-pass or high-pass filter, because the station wants to keep receiving on both sides of the unwanted signal.

If the problem were one narrow carrier at 6.61 MHz, a notch might be enough. If the problem were many transmitters across a wider allocation, a band-reject filter would be more realistic.

## Filter impedance and placement

A filter is part of the RF system. Its impedance should match the line or equipment where it is inserted. A serious mismatch can create reflections, loss, or misleading measurements. In common amateur coax systems, that often means using a filter designed for the same nominal impedance as the feedline and radio.

A filter also needs the right ratings for its location. A filter in a transmit line must handle the transmitter's power. A filter built only for receiving can be damaged if transmitter power reaches it, so keep receive-only filters out of transmit paths. An AC line filter must be rated for mains voltage and for the current the equipment draws.

Placement matters as much as type. This list gathers the placement rules from the whole lesson:

- receiver overload filters belong before the receiver stage that overloads;
- ferrite chokes for common-mode cable pickup belong close to the affected device, or at the point where common-mode current begins, such as the station feedline;
- AC line filters belong in the power lead of the noisy device or of the disturbed equipment, as the filter is designed; and
- transmitter harmonic filters belong in the transmitter output path, before the antenna system can radiate the unwanted energy (next lesson).

### In the real world: solar-inverter noise path

A station hears a rough buzz across several HF bands when a nearby solar inverter starts. The noise may leave on DC panel leads, AC power wiring, control cables, or the inverter case and bonding path.

The cure depends on the path. Common-mode ferrites on a cable can reduce RF current on that cable. A mains-rated filter belongs in the power path it is designed for. Internal repair or replacement belongs to qualified service people because inverter wiring can be hazardous.

## Symptom triage table

Use this table as a starting point. Each likely cause is a hypothesis to test, not a verdict. If the first cure does not help, go back to the clues.

| Symptom | Likely cause to test first | First cure to try |
|---|---|---|
| Weak receiver loses signals near a strong off-channel transmitter | Front-end overload or desensitization | More separation or a suitable input filter |
| False signal appears only when two strong signals are present | Intermodulation in a non-linear junction or receiver front end | Find the mixing source and add a suitable receiver filter |
| Speaker, telephone, or intercom hears your audio without being tuned | Audio rectification in the affected device or lead | Shorten leads and add ferrites or a plug-in RFI filter at the device |
| One narrow steady carrier is close to the desired signal | A single-frequency interferer near the receiver passband | Consider a notch filter before the affected receiver stage |
| A buzz across several HF bands stops when a nearby charger, lamp, or inverter is off | Switching noise from that device | Ferrites on its leads, a mains-rated line filter, or repair or replacement of the device |
| Only one or two channels are hit, the trouble lines up with a multiple of your frequency, and a high-pass filter at the device does not clear it | A transmitter harmonic | Stop using that setup and follow the next lesson's transmitter checks |

## Neighbourly troubleshooting etiquette

Most interference problems are solved faster when people feel heard. The technical work is important, but so is the conversation.

A good approach is:

1. Thank the person for reporting the symptom.
2. Ask for dates, times, affected devices, and what they heard or saw.
3. Offer short, scheduled tests rather than surprise transmissions.
4. Keep your tests brief and log power, band, antenna, and results.
5. Start with reversible, low-risk fixes such as ferrites, lead routing, and receiver filters.
6. Do not open or modify another person's equipment unless you are qualified and the owner clearly agrees.
7. If your station is producing spurious emissions, stop using that setup until it is repaired.

## Try it

Try these before reading the feedback below.

1. An intercom is quiet when its 18 m button cable is unplugged. Why test a shorter cable or ferrite near the intercom?

:::answer
The long cable can pick up RF and deliver it to a non-linear input. Shortening or choking near the device tests that path.
:::

2. Weak signals disappear near a clean test transmitter at 100 W, but the symptom is much weaker at 10 W. What does that trend suggest?

:::answer
Smooth improvement as the strong signal is reduced supports receiver overload or desensitization. The trend alone does not show a transmitter defect.
:::

3. Transmitters at 151.2 MHz and 153.8 MHz accompany a false scanner signal at 156.4 MHz. Find a possible product and a first test.

:::answer
2 x 153.8 - 151.2 = 156.4 MHz. Try suitable front-end filtering ahead of the scanner. Attenuation is a fallback because it also weakens wanted signals.
:::

4. A weak 10.140 MHz signal has a birdie, a steady unwanted carrier, 700 Hz away. Which filter width deserves consideration?

:::answer
A narrow notch may remove less nearby spectrum than a broad band-reject filter when only one narrow carrier is the problem.
:::

5. A choke at the station desk does nothing for an intercom lead, but moving it to the intercom end helps. Why?

:::answer
The lead after a choke can still pick up RF, so location close to the affected input matters.
:::

## Radio connection

Interference suppression uses circuit ideas from earlier modules. Inductors become chokes, capacitors become RF bypass paths, filters pass one range while rejecting another, and a non-linear device can mix or detect signals.

The practical difference is that the circuit may be inside a neighbour's speaker, a television input, your receiver front end, your solar-inverter wiring, or your station's own cable routing.

## Common mistakes

- Assuming that interference in a neighbour's device always proves your transmitter is dirty.
- Treating one clue, or one matching calculation, as proof of the cause.
- Assuming a dummy load stops all radiation during a test.
- Assuming that a clean transmitter means no station-side changes can help.
- Placing a filter after the receiver stage that is already overloaded.
- Treating ferrite chokes as decoration instead of placing them close to the affected equipment.
- Expecting a common-mode ferrite choke to fix every differential noise problem inside a power lead.
- Making speaker and accessory leads longer when they are already acting as antennas.
- Using a notch filter when an entire band of strong signals must be reduced.
- Ignoring filter impedance and creating a mismatch where the filter is inserted.
- Arguing with a neighbour before collecting repeatable observations.

## Illustration brief

Alt text: Frequency-response sketches for low-pass, high-pass, band-pass, band-reject, and notch filters.

Description: Draw five small graphs with frequency increasing left to right and response increasing upward. Show low-pass high on the left and low on the right, high-pass low on the left and high on the right, band-pass high only in the middle, band-reject low over a middle band, and notch as one narrow dip. Label pass and attenuate regions with text, not colour-only coding.

## Summary

- Troubleshooting clues suggest which test to run next; they are not proof on their own.
- Strong signals can overload or desensitize a receiver even when the transmitter is not faulty.
- Intermodulation occurs when signals mix in a non-linear stage and create new frequency components.
- Audio rectification turns RF pickup into audible sound in equipment that was not intended to receive radio.
- Common-mode current flows the same way on all conductors; differential-mode current flows out and back. Ferrite chokes are common-mode cures; they do not fix every differential noise path.
- Low-pass, high-pass, band-pass, band-reject, and notch filters are named for what they pass or attenuate.
- A filter should match the system impedance and be placed before the stage or path where the unwanted energy causes trouble.
- Calm logs, scheduled tests, and reversible fixes make neighbour troubleshooting more effective.
