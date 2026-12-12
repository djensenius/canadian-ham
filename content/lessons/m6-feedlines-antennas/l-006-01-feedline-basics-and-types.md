---
type: lesson
id: L-006-01
moduleId: M6
categoryIds:
  - B-006
title:
  en: "Feedline basics and types"
  fr: null
covers:
  - B-006-001
  - B-006-002
  - B-006-003
objectives:
  - "Explain the job of a feedline between radio and antenna."
  - "Compare coaxial, twin-lead, and open-wire construction."
  - "Choose feedline based on surroundings and common-mode concerns."
prerequisites:
  - L-005-05
estimatedMinutes: 35
quizIds:
  - QZ-L-006-01-A
status: draft
---
# Feedline basics and types

A radio usually does not connect straight to the antenna element. RF energy travels from the transceiver, through a feedline, to the antenna feed point. On receive, the same line carries very small RF signals back to the receiver.

A feedline should guide RF energy instead of becoming an unwanted radiator. Common-mode current is unwanted RF current on the outside of a feedline or on station leads. The best feedline depends on impedance, balance, loss, weather, nearby metal, and connector choices.

## Learning objectives

By the end of this lesson, you can:

- describe what a transmission line does in an amateur station;
- explain characteristic impedance without confusing it with DC resistance;
- compare coaxial cable, twin-lead or window line, and open-wire line;
- explain why a balun is used between balanced and unbalanced parts; and
- choose practical feedline and connectors for common station layouts.

## What a feedline does

A feedline carries RF energy between station blocks. The station end may be a transmitter, receiver, tuner, or meter. The antenna end is the feed point. In this course, feedline and transmission line mean the same thing.

Every transmission line has a characteristic impedance, often written as Z0. It is the ratio of RF voltage to RF current in a wave travelling along the line, with no reflected wave mixed in. It is not the resistance you would read with an ordinary DC ohmmeter.

Z0 comes from the line's shape and insulation, not its length:

- In coax, the key shape is the ratio of the shield's inside diameter to the centre conductor's diameter.
- In open-wire line, the key shape is the spacing between the two conductors compared with the wire diameter.

When the load at the far end equals the line's Z0, the load ideally absorbs all the arriving energy and reflects essentially none. With a matched load, changing line length does not change the match seen by the radio.

When the load is badly mismatched, some energy bounces back toward the radio. The forward and reflected waves combine along the line. As a result, the impedance measured at the radio end depends on line length. The next lesson explains these reflections and how an SWR meter measures them.

### In the real world: cutting coax does not change Z0

A roll of fifty-ohm coax is cut into a 12 m piece and an 8 m piece. Both pieces are still fifty-ohm coax.

Cutting length did not change the centre conductor, dielectric, or shield spacing. The shorter piece may have less total loss, but it is not a different impedance line.

## Coaxial cable

Coaxial cable, usually called coax, has a centre conductor, insulation around that conductor, and a surrounding shield. The shield helps keep RF energy inside the cable and helps keep external noise out.

Most modern amateur transceivers use fifty-ohm coaxial connections. TV and cable-television systems in homes often use seventy-five-ohm coax. That contrast is useful background, but amateur transmitters, dummy loads, and standing wave ratio, or SWR, meters commonly expect fifty ohms.

Coax is unbalanced because one side is normally the shield and is often connected to equipment ground. That makes coax convenient near equipment, through walls, near masts, and near metal supports. It is also practical when the route must tolerate moisture, ice, or casual contact with building materials.

### Inside the coax

The insulation between the centre conductor and shield is the dielectric. The dielectric affects velocity factor, which is the fraction of light speed at which an RF wave travels in that cable.

Foam dielectric can reduce cable loss because it is mostly air, and air has less dielectric loss than solid plastic.

Solid dielectric is better when coax is wound tightly on a ferrite toroid to make a common-mode choke. Tight bends can push the centre conductor through soft foam toward the shield. Solid plastic holds the conductor in place, so a short is less likely.

The outer conductor also varies. A continuous solid shield gives the best shielding. Double braid shields better than single braid. Foil can be damaged by repeated flexing.

### In the real world: TV coax and radio coax

A house may already have seventy-five-ohm TV coax in the walls. A mobile radio, HF transceiver, or dummy load will usually expect fifty ohms.

For a receive-only experiment, many cable types may pass a signal. For transmitting, choose the impedance and power rating the radio system needs. Do not assume every cable with a coax connector is the right feedline.

### Common connector names

| Connector | Common beginner encounter | Practical note |
|---|---|---|
| PL-259 / UHF | Many HF transceivers and larger coax jumpers | Familiar and rugged, but weatherproofing is still your job. |
| BNC | Test gear and low-power portable equipment | Quick connect and disconnect; often used for instruments. |
| SMA | Many handheld radios | Small threads; avoid cross-threading and sideways strain. |
| Type N | Outdoor VHF/UHF and higher-quality coax runs | Designed with better weather resistance and RF performance. |

## Balanced lines: twin-lead, window line, and open-wire line

Balanced feedline uses two matching conductors that carry equal and opposite RF currents. Neither conductor is the grounded one.

- Twin-lead holds two wires side by side in a flat plastic ribbon.
- Window line is similar, but has openings cut in the plastic web to reduce weight and loss.
- Open-wire line keeps the wires apart with insulating spreaders, so mostly air sits between them.

Balanced line can have very low loss when it is installed in open air and kept away from metal. Nearby metal, wet branches, gutters, tower legs, or a long run against a fence can disturb the fields around the line. A balanced line normally wants clear space.

Open-wire line often handles mismatch with less heating than small coax. That does not mean every station should use it. It means a station with space, supports, and a tuner that can feed a balanced line can benefit from it.

## Balanced and unbalanced parts

A centre-fed dipole is a balanced antenna. A coax cable is unbalanced. A balun, short for balanced-to-unbalanced, helps connect those two worlds. A balun can also reduce unwanted current on the outside of the coax shield.

Put the balun where the balanced and unbalanced parts meet. For a coax-fed dipole, that point is usually the antenna feed point. For window line fed by an unbalanced tuner output, that point is at the tuner output before the balanced line begins.

::figure feedline-types-balun
Alt text: A radio feeding a centre-fed dipole through a balun, with coax, window-line, and open-wire cross-sections below.
Text equivalent:
- The top sketch shows a radio sending RF along a line to a balun at the dipole feed gap.
- The dipole is drawn as two horizontal arms with a labelled centre feed gap.
- The coax cross-section labels the centre conductor and shield.
- The window-line cross-section shows two balanced conductors in a plastic web.
- The open-wire cross-section shows two balanced conductors held apart by spreaders.
::

### In the real world: feeding a simple dipole

A backyard dipole is fed by fifty-ohm coax. The dipole legs should carry equal and opposite RF currents. The coax shield, however, is part of an unbalanced line.

A balun at the antenna feed point helps the coax feed the dipole symmetrically. It belongs where the balanced antenna meets the unbalanced feedline.

## Choosing a feedline for the route

Start with the route, not a catalogue page.

- If the line must pass near metal siding, along a mast, or through a wall, coax is usually the forgiving choice.
- If the line can be kept in clear air from the antenna to a tuner with a balanced output, open-wire line can be efficient.
- If the route will ice over or rub against objects, coax is mechanically easier to protect.
- If VHF or UHF loss matters, choose a larger or lower-loss coax rather than the smallest convenient cable.
- Keep connectors clean and tight so small contact resistance does not become heat, noise, or intermittent operation.

## Try it

1. A fifty-ohm coax jumper is shortened from 9 m to 5 m. What happens to its characteristic impedance?

:::answer
It remains fifty ohms because geometry and dielectric did not change.
:::

2. A window-line run is draped along a steel railing. What should you change?

:::answer
Move it away from metal or choose coax for that section.
:::

3. A handheld antenna connector feels stiff. What is the safe next action?

:::answer
Stop and realign the SMA threads; do not force them.
:::

4. A dipole is fed with coax and the microphone tingles during transmit. What feed-point device might help?

:::answer
Investigate common-mode current and a suitable feed-point balun or choke. Stop using the unsafe setup while troubleshooting.
:::

5. Which feedline is practical for a wet garden route close to soil?

:::answer
Coax is the practical choice for that route.
:::

## Radio connection

Feedline choices show up as station behaviour. A clean coax run can make a mobile VHF station dependable. Carefully installed open-wire line can keep HF losses low on several bands. A poor route can waste power, bring RF into the operating position, or make tuning change with the weather.

When you troubleshoot, think in blocks: transmitter, jumper, meter, tuner, main feedline, balun or choke, antenna feed point, and antenna.

## Common mistakes

- Treating characteristic impedance as if it were measured with a DC ohmmeter.
- Assuming a shorter feedline and a different feedline impedance are the same idea.
- Running balanced line tight against metal and expecting it to behave as though it were in open air.
- Putting a balun at a random convenient point instead of where balanced and unbalanced parts meet. For a coax-fed dipole, that is the antenna feed point. For window line fed from an unbalanced tuner, it is the tuner output.
- Forgetting that connector condition is part of RF performance.

## Illustration brief

Alt text: Three feedline cross-sections showing coax, window line, and open-wire line, with arrows from transceiver to antenna.

Description: Draw a simple ink-brush station chain. At left, a transceiver connects to three labelled feedline sketches: coax with centre conductor and shield, window line with two flat embedded wires, and open-wire line with two wires separated by small spreaders. At right, show a dipole with a small balun symbol at the feed point. Use callouts for "shielded and unbalanced," "balanced in plastic," and "balanced in open air."

## Summary

- A feedline guides RF energy between the radio and the antenna.
- Characteristic impedance depends on conductor ratios and dielectric, not ordinary DC resistance.
- Matched loads keep line length from changing the match; mismatched loads make the input impedance depend on line length.
- Coax is shielded, unbalanced, and practical near equipment and metal.
- Amateur transmitters commonly use fifty-ohm coax; home TV systems often use seventy-five-ohm coax.
- Twin-lead, window line, and open-wire line are balanced lines that need clear routing.
- A balun connects balanced and unbalanced parts and can help control common-mode current.
