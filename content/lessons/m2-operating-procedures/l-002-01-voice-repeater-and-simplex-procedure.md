---
type: lesson
id: L-002-01
moduleId: M2
categoryIds:
  - B-002
title:
  en: "Voice, repeater, and simplex procedure"
  fr: null
covers:
  - B-002-001
  - B-002-002
  - B-002-003
  - B-002-004
objectives:
  - "Make concise voice contacts on repeaters and simplex channels."
  - "Use phonetics for clear identification."
  - "Listen first and use only the power needed."
prerequisites:
  - L-003-05
  - L-006-02
estimatedMinutes: 45
quizIds:
  - QZ-L-002-01-A
status: draft
---
# Voice, repeater, and simplex procedure

Two handheld operators can hear a hilltop repeater even when buildings block their direct path. Later, they move closer together and can speak directly. Good operating means choosing the path they need while leaving room for everyone else.

The same habits work on both paths: listen, identify clearly, keep the message brief, and pause for replies.

## Learning objectives

By the end of this lesson, you can:

- make a directed call, answer CQ, and join a repeater conversation;
- explain repeater access tones, offsets, coordination, and time-out timers;
- spell identification with standard phonetics;
- decide when a direct simplex contact can replace a repeater contact; and
- share frequencies through careful testing, spacing, and power control.

## Choose a relay or a direct path

A repeater is a relay station, usually on a hill or tall building. It receives your signal and retransmits it from that high site. The extra antenna height helps extend the range of portable and mobile stations.

A repeater listens on its input frequency and transmits on a different frequency, its output. Keeping them apart stops its strong transmitter from blocking its own receiver.

Your radio does the reverse: it listens to the repeater output and transmits on the repeater input. The difference between the two frequencies is called the offset. For two-metre FM repeaters, the standard offset is 600 kHz. The offset direction tells you whether the input is above the output (positive) or below it (negative).

Many repeaters also expect an access tone. CTCSS, short for continuous tone-coded squelch system, is the common type. Your radio adds a steady low-pitched tone to your speech. The tone sits below the normal voice range, so it is often called sub-audible. The repeater passes your audio only when it detects the expected tone. The tone controls access; it does not make a conversation private.

Before calling, set three things: the output frequency, the offset and its direction, and any access tone. Together they put your radio on the right input with the right tone.

Nearby repeaters need channels that do not interfere with each other. Frequency coordination is the process that recommends VHF and UHF repeater channels to reduce conflicts with nearby systems. A frequency that sounds quiet to you is not enough evidence that it is a suitable new repeater channel.

### Worked example: setting a negative offset

For an illustrative setup, a repeater transmits on 146.940 MHz and uses a negative offset. This is a calculation example, not a local channel recommendation.

- Given: output = 146.940 MHz; offset = 600 kHz = 0.600 MHz, negative.
- Find: the handheld's transmit frequency.
- Formula: radio transmit frequency = repeater output - offset magnitude.
- Substitute: transmit frequency = 146.940 MHz - 0.600 MHz.
- Answer: transmit on 146.340 MHz and receive on 146.940 MHz.
- Sanity check: a negative offset puts the input below the output.

### Faded practice: program a positive offset

An illustrative repeater output is 145.230 MHz with a positive 600 kHz offset. This is arithmetic practice, not a channel recommendation.

- Given: output = 145.230 MHz; positive offset = 600 kHz = ___ MHz.
- Find: the radio's transmit frequency.
- Formula: transmit frequency = output + offset magnitude.
- Complete: transmit frequency = 145.230 MHz + ___ MHz = ___ MHz.
- Sanity check: should the transmit setting be above or below the output?

Pause and fill the gaps before checking below.

### Check your work: positive offset

600 kHz = 0.600 MHz. The transmit setting is 145.830 MHz, above the output. The radio still receives on the repeater output.

### Use simplex for a direct path

Simplex is the direct alternative: both stations send and receive on one shared frequency, with no relay in between.

To find out whether a direct path might work, listen on the repeater's input frequency while the other station talks. Many FM radios have a reverse function that switches to the input for this check. If you hear that station clearly on the input, you are receiving it directly. Both operators should confirm reliable copy before moving to a simplex channel.

Choose that simplex channel with care. A repeater's input can sound quiet to you because its users are too far away for you to hear directly. The repeater still hears them, so a simplex conversation there would interfere with them. Avoid local repeater frequencies when you choose a simplex channel. If you find your direct contact is on one, move to another frequency.

For local contacts that VHF or UHF can handle, use those bands. That leaves HF less crowded for the longer paths it is better suited to.

::figure voice-repeater-simplex
Alt text: A portable radio reaches another portable through a hilltop repeater, then both move to a direct simplex path.
Text equivalent:
- The input arrow runs from portable A to the hilltop repeater and is labelled CTCSS + offset.
- The output arrow runs from the repeater to portable B.
- A separate direct arrow between the portables is labelled simplex.
::

## Leave room on the repeater

Listen before your first transmission. Then leave a short pause before each later transmission. Those gaps let another operator join or ask for help.

Each turn at the microphone is called an over. Keep overs short. A long over can block someone who needs the repeater for an emergency.

A time-out timer is a repeater feature that cuts off a transmission that lasts too long. It protects against problems such as a stuck microphone. Do not use the timer to pace a conversation; end each over well before it would trip.

To join an ordinary conversation, give your call sign in a gap and wait for the speakers to acknowledge you. Distress is different: give your call sign and describe the situation in the gap, without waiting to be invited. The lesson on distress, urgency, and safety traffic later in this module develops that procedure.

### Worked example: joining without talking over someone

A club member hears two stations discussing an antenna. The member has a short question.

1. Listen until a transmission ends, then allow a clear gap.
2. Say your call sign, for example “VA3PQR”.
3. Wait for an invitation rather than launching into the question.
4. Ask briefly, then release the microphone so others can reply.

### Use plain language for location

When asking where someone is, use ordinary words. Plain language is clearer than 10-codes, the numbered phrases used by some other radio services. Not every listener on a shared amateur channel knows them.

## Make the call sign easy to copy

Noise can make B, D, E, G, P, and V sound alike. The International Telecommunication Union, or ITU, sets a standard phonetic alphabet that gives each letter a distinct spoken word. Use these words to spell your call sign when you identify, and to repeat any part of a call sign that someone missed.

| Letter | ITU word | Letter | ITU word |
|---|---|---|---|
| A | Alfa | N | November |
| B | Bravo | O | Oscar |
| C | Charlie | P | Papa |
| D | Delta | Q | Quebec |
| E | Echo | R | Romeo |
| F | Foxtrot | S | Sierra |
| G | Golf | T | Tango |
| H | Hotel | U | Uniform |
| I | India | V | Victor |
| J | Juliett | W | Whiskey |
| K | Kilo | X | X-ray |
| L | Lima | Y | Yankee |
| M | Mike | Z | Zulu |

Practise your own call sign first. Then practise letters you tend to confuse. When someone is struggling to copy, keep using the standard words. Invented words are harder to recognize because the listener is not expecting them.

## Tell listeners who you want

A directed call names a particular station. Say that station's call sign first, then “this is”, then your own call sign. Putting the destination first tells everyone listening who should answer.

CQ is different: it is an open invitation for any station to answer. A CQ call repeats both the invitation and your call sign, which gives a listener time to notice the call and copy who is calling. On a repeater, a long CQ is rarely needed; a directed call, or your call sign and a note that you are listening, usually does the job.

Keep these three voice patterns distinct:

| Purpose | Opening | Identification |
|---|---|---|
| Invite any station | Repeat CQ three times. | Add “this is”; repeat your own call three times. |
| Reply to a CQ | Give the caller's identification once. | Add “this is” and your own call. |
| Call a known station | Name the intended listener. | Add “this is” and your own call. |

### In the real world: directing a reply

VA3PQR hears VE2LMN calling CQ. VA3PQR replies, “VE2LMN, this is VA3PQR.” The destination comes first, so other listeners know the reply is for VE2LMN. The same order works for a directed call on a repeater.

## Give a voice signal enough space

A single-sideband (SSB) voice signal is a few kilohertz wide; it is not a single point at the frequency shown on the dial. Leave about 3 kHz between your signal and an SSB contact already under way.

Adjusting an antenna tuner usually needs a short transmitted signal, and that signal goes out over the air. Before joining an HF SSB net, follow these steps:

1. Pick a spot 3 kHz to 5 kHz from the frequency the net is using.
2. Listen there first, so your test does not cover another contact.
3. Make the tuner adjustment briefly.
4. Return to the net frequency and wait for net control.

Which sideband to use is also a shared convention. For ordinary amateur HF voice, operators generally use lower sideband below 10 MHz and upper sideband from 10 MHz upward. This practical rule is not universal for every mode or service. It explains the usual choices: lower sideband at 3 755 kHz, and upper sideband on twenty metres, around 14 MHz.

For lengthy tests, replace the antenna with a dummy load. A dummy load is a resistive load that absorbs RF as heat instead of sending repeated test signals over the air. Use a load rated for the test power and duration.

## Share the frequency, not just the microphone

A band plan voluntarily groups compatible modes and activities within a band. Following it reduces avoidable interference, but a schedule does not reserve a frequency.

A net is a scheduled on-air meeting run by a net control station. If the net's usual channel is busy, net control should politely ask whether the current users can move. If they cannot, the net finds a clear channel. If you are already talking when a scheduled net is about to start, move as a courtesy where possible.

Propagation can change during a contact and bring in interference from other stations. Agree with the other operator on another clear frequency rather than trying to overpower the interference.

If your signal is much stronger than needed, reduce power. Check that the other operator can still copy reliably as you do. Lower power saves battery energy and reduces unnecessary RF exposure and interference.

## Try it

Pause here. Work through each prompt before you reveal its answer.

1. An illustrative two-metre repeater output is 147.180 MHz with a positive standard offset. Find the radio's transmit frequency.

:::answer
The offset is 0.600 MHz. Adding gives 147.780 MHz. Positive means your radio transmits above the output, unlike the worked example.
:::

2. You hear your friend clearly on a repeater input. What still needs checking before you move the conversation off the repeater?

:::answer
Your friend must also hear you directly. Choose a proper simplex channel, not a repeater input, and confirm reliable copy both ways.
:::

3. A nearby station says your voice is strong but distorted. Recall the signal-quality lesson: should your first move be more RF power or an audio-setting check?

:::answer
Check microphone technique, gain, and deviation. Strength and clean audio are different; more power does not cure distorted speech.
:::

## Radio connection

Every setting serves a listening task. Offset and tone let you reach the relay; phonetics let people copy your identity. Pauses, sensible spacing, clean tests, and modest power leave that path useful for the next operator.

## Common mistakes

- Programming only the displayed receive frequency: check input, offset direction, and tone too.
- Treating a quiet receiver as proof that a channel is unused: check local channel plans and listen first.
- Holding the microphone until the timer cuts in: use short overs and deliberate pauses instead.
- Leaving a nearby conversation on the repeater after direct copy works: choose a proper simplex channel.
- Assuming a net owns its scheduled channel: cooperate with existing users and be ready to move.

## Illustration brief

Alt text: A portable radio reaches another portable through a hilltop repeater, then both move to a direct simplex path.

Description: Draw two handheld operators on opposite sides of a town. Show a first path from operator A up to a hilltop repeater and down to operator B, with separate arrows labelled input and output. Beside it, show a second direct arrow labelled simplex after the operators confirm they can hear each other. Add small callouts for pause, CTCSS tone, offset, and clear channel.

## Summary

Choose the simplest reliable path, then make it easy for others to share. A repeater adds reach; simplex frees the relay when both stations can copy directly. Clear calls, standard phonetics, pauses, careful tests, and appropriate spacing make either path useful without unnecessary interference.
