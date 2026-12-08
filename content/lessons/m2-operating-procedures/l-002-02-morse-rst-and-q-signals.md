---
type: lesson
id: L-002-02
moduleId: M2
categoryIds:
  - B-002
title:
  en: "Morse, RST, and Q signals"
  fr: null
covers:
  - B-002-005
  - B-002-006
  - B-002-007
objectives:
  - "Use common Morse calling abbreviations in routine contacts."
  - "Decode RST reports for voice and Morse contacts."
  - "Recognize common Q signals used in amateur procedure."
prerequisites:
  - L-002-01
  - L-005-04
estimatedMinutes: 40
quizIds:
  - QZ-L-002-02-A
status: draft
---
# Morse, RST, and Q signals

You call a station in Morse and receive an answer too fast to copy. Sending faster will not solve that problem. A useful contact needs a shared pace, clear identification, and an honest report of what each operator hears.

Morse code sends each character as a pattern of short and long elements, often called dots and dashes. On the air, Morse is usually sent as CW, short for continuous wave: the transmitter switches a steady RF signal on and off to form the elements.

## Learning objectives

By the end of this lesson, you can:

- call and answer in Morse at a pace you can receive;
- use short procedural groups without mixing up their jobs;
- separate readability, strength, and tone in a reception report;
- estimate power changes from a calibrated S-meter under stable conditions; and
- choose Q signals that make an operating step clearer.

## Build a contact from small pieces

Listen first, just as you would on voice. Then, before calling, send QRL?, a short group that asks whether the frequency is in use. Pause and listen after sending it. If someone answers, or you hear a contact in progress, find another frequency. Sending the question without listening for the answer defeats its purpose.

Two more groups build every call. CQ invites any station to answer. DE means “from”: it separates the call sign of the station being called from the sender's own call sign. A routine Morse call and its reply use different repetition patterns:

| Purpose | Opening | Sender identification |
|---|---|---|
| General call | Repeat CQ three times, then DE. | Repeat your own call three times. |
| Reply to that call | Repeat the caller's identification twice, then DE. | Repeat your own call twice. |

The station that answers will often reply at the speed you called. So send only as fast as you can reliably receive. Repeating the call signs helps a listener copy them through fading, but repeating a call endlessly wastes time you could spend listening.

### Worked example: follow the direction of a reply

VE2LMN has just called CQ. VA3PQR answers. These are illustrative call signs for a practice exchange.

1. VA3PQR sends VE2LMN twice so the intended listener is clear.
2. VA3PQR sends DE to mark who the reply is from.
3. VA3PQR sends VA3PQR twice, then leaves time for an answer.

The destination-before-source order matches a directed voice call. The Morse reply repeats each call because individual characters can disappear in noise.

## Use short groups for clear jobs

Short groups save keying time. Each group has its own job, so learn them separately rather than treating them as interchangeable. For example, K and R are both single letters sent around a handover, but they do different jobs.

| Group | Operating job |
|---|---|
| CQ | Invite anyone listening to make contact. |
| DE | Mark the source: the sender's call follows it. |
| K | Hand the channel over for a reply from any station. |
| R | Confirm that the message was received completely. |
| DX | Refer to a distant station or contact. |
| 73 | Close with good wishes. |
| QSK | Full break-in: the receiver works in the gaps between keyed elements. |

With full break-in, your receiver switches on in the short gaps between your own dots and dashes. If another station starts sending, you hear it while you are still keying. It is a station feature, not permission to cover someone else's transmission.

A CW signal is narrow, but it still needs room. Leave 150 Hz to 500 Hz between your signal and a CW contact already in progress. Voice needs much wider spacing because a voice signal covers a wider range of frequencies.

## Report what reaches your receiver

A signal report describes how the other station arrives at your receiver. It is not a rating of the other operator's equipment. The report has three parts:

- Readability: how easily you can understand the message.
- Strength: how strong the received signal is.
- Tone: how clean the keyed note sounds, for Morse only.

The letters RST fix the order: readability, signal strength, then tone. Voice reports normally use only R and S. Judge each part separately: a loud signal can still be hard to understand.

| Part | Digit | What the digit describes |
|---|---:|---|
| Readability | 1 | Unreadable. |
| Readability | 3 | Readable with considerable difficulty. |
| Readability | 4 | Quite readable; practically no difficulty. |
| Readability | 5 | Perfectly readable. |
| Strength | 1 | Faint signals, barely perceptible. |
| Strength | 3 | Weak. |
| Strength | 5 | Fair strength. |
| Strength | 7 | Moderately strong. |
| Strength | 9 | Extremely strong. |
| Tone | 9 | A clean, steady note: perfect tone. |

### Worked example: keep the three observations separate

A Morse signal is quite readable, with practically no difficulty. Its strength is moderately strong and its note is clean.

1. Match readability to the table: R = 4.
2. Match received strength separately: S = 7.
3. Match the clean note to tone: T = 9.
4. Keep the table order, R then S then T: send 479.

### Voice reports use readability and strength

For a voice signal, give only the readability and strength digits. The tone digit describes a keyed Morse note, so it has no meaning for speech, however pleasant the voice sounds.

### Read strength above S9

Strength meters, called S-meters, usually stop counting S-units at S9. Above that, a report adds a decibel value: “S9 plus” a number of decibels means the meter reads that many decibels above S9. The added value describes strength only; it does not extend the readability scale.

### Reports through a repeater

When you listen through a repeater, you receive the repeater's transmitter, not the other station directly. Report the signal and audio as they reach you from the repeater. That output cannot tell you exactly how the other station's own signal arrives at the repeater's input.

### In the real world: useful reports beat flattering reports

If words disappear in fading, say so. If the relay is strong but the speaker is quiet, describe the audio problem. Automatic perfect reports hide the evidence that another operator needs to improve copy.

::figure morse-rst-contact-flow
Alt text: A Morse contact flow showing a busy-frequency check, CQ, DE, call signs, a signal report, and sign-off.
Text equivalent:
- The timeline labels are QRL?, CQ, DE, calls, RST, and 73.
- The side panel has three gauges labelled R, S, and T, with a meter label.
::

## Connect meter steps to power ratios

An S-unit is a marked step on a receiver's S-meter. For the Basic model, assume a meter calibrated at 6 dB per S-unit. Link that to power in three steps:

1. A 3 dB rise is about a doubling of power.
2. So 6 dB is two doublings: 3 dB + 3 dB in decibels, or 2 x 2 in power.
3. One S-unit up therefore needs about a fourfold power increase. One S-unit down leaves about a quarter of the power.

The model only works when power is the only thing that changes. It needs a steady path, unchanged antennas, and the same receiver settings. Real S-meters may not follow the calibration closely. Fading or a turn of the antenna can move the meter without any change in transmitter power.

### Worked example: predicting a rise

An illustrative station raises its transmitter power while all other conditions stay steady. Assume the calibrated meter model above.

- Given: old power = 18 W; new power = 72 W.
- Find: approximate S-meter change at the receiving station.
- Formula: power ratio = new power / old power; each calibrated step needs about a fourfold ratio.
- Substitute: power ratio = 72 / 18 = 4.
- Answer: about one S-unit upward on the calibrated meter.
- Sanity check: doubling to 36 W and doubling again to 72 W accounts for both power doublings.

### Worked example: predicting a fall

Now suppose another station cuts power from 60 W to 15 W under the same model.

- Given: old power = 60 W; new power = 15 W.
- Find: approximate S-meter change.
- Formula: power ratio = new power / old power.
- Substitute: power ratio = 15 / 60 = 0.25.
- Answer: about one S-unit downward, or a 6 dB fall.
- Sanity check: halving to 30 W and halving again to 15 W reverses the two doublings.

### Faded practice: predict a smaller signal

A transmitter drops from 36 W to 9 W. Keep the same calibrated meter and stable-path assumptions.

- Given: old power = 36 W; new power = 9 W.
- Find: the approximate meter change.
- Formula: power ratio = new power / old power.
- Complete: ratio = 9 / 36 = ___; 36 W -> ___ W -> 9 W.
- Predict: the meter moves about ___ S-unit in which direction?
- Sanity check: did you count both halvings rather than treating one halving as a full S-unit?

Finish both halvings before reading on.

### Check your work: smaller signal

The ratio is 0.25. Halving gives 36 W -> 18 W -> 9 W. Two halvings mean about one S-unit downward, or a 6 dB fall. The estimate no longer isolates power if the path or antenna changes.

## Choose Q signals by the task

Q signals are three-letter groups that each start with Q and stand for a whole phrase. Adding a question mark turns a statement into a question. For example, QRL? asks whether a frequency is busy, while QRL without the question mark states that it is busy.

| Task | Q signal | Meaning in use |
|---|---|---|
| Check the channel | QRL? | Ask whether the frequency is occupied. |
| Check readiness | QRV? | Ask if the other operator is ready. |
| Check for traffic | QRU? | Ask if there is anything to pass to you. |
| Identify a caller | QRZ? | Ask the station calling you to identify itself. |
| Adjust the pace | QRS | Ask for slower sending. |
| End sending | QRT | Stop transmitting. |
| Move the contact | QSY | Move to another frequency. |
| Describe fading | QSB | The received level is rising and falling. |
| Confirm a message | QSL? | Ask for acknowledgement of receipt. |
| Describe interference | QRM | Other signals are interfering. |
| Describe static | QRN | Natural noise is troubling reception. |
| Describe copy | QRK | Refer to readability. |
| Reduce power | QRP | Reduce transmitter power; also used for low-power operation. |
| Arrange a later call | QRX | Pause; the sender will call again later. |
| Give a location | QTH | Introduce the station's location. |

### Memory trick: group Q signals by job

- Helps remember: QRM, QRN, QTH, QSY, and QRZ?.
- Trick: M suggests man-made signals; N suggests natural noise. Pair QTH with “there” for location, QSY with “shift” for a frequency move, and QRZ? with “who is calling?”
- Limit: these cues cover only the listed groups. Use the table for their exact meanings.

Q signals were designed for Morse. On voice, use plain language when it is clearer; an abbreviation helps only when both operators understand it.

## Try it

Try these independently before you reveal each answer.

1. Under the calibrated, stable-path model, a transmitter drops from 48 W to 12 W. Predict the S-meter change and explain your reasoning.

:::answer
Power halves from 48 W to 24 W, then to 12 W. That is a quarter of the starting power, so expect roughly one S-unit downward. A changing path would make that prediction unreliable.
:::

2. You need slower Morse, then the signal fades before you copy the next word. Which group requests a slower pace, and which describes the fading?

:::answer
Use QRS for the pace and QSB for fading. One asks the operator to change something; the other describes reception.
:::

3. A relayed voice signal is very strong, but several words are lost in rough audio. Why should the report separate readability from strength?

:::answer
The repeater output can be strong while speech remains hard to understand. Report both observations; do not add a Morse-tone digit to a voice report.
:::

## Radio connection

Morse procedure is a listening loop, not a list of codes to recite. Check the channel, call at a usable pace, identify the stations, and report what arrived. A compact group is useful when it helps the next operator decide what to do.

## Common mistakes

- Calling faster than you can copy: the reply may arrive at that same pace.
- Treating K and R as the same handover: K invites a reply; R confirms receipt.
- Giving a strong signal full readability automatically: judge whether you can understand it.
- Treating an S-unit as a single power doubling: the calibrated model needs two doublings.
- Blaming every meter change on power: fading, antennas, and receiver settings also matter.
- Using Q signals on voice when plain words would avoid confusion.

## Illustration brief

Alt text: A Morse contact flow showing a busy-frequency check, CQ, DE, call signs, a signal report, and sign-off.

Description: Draw a small timeline with dots and dashes above labels: QRL? and listen, CQ CQ CQ, DE, caller call sign, answer, RST, and 73. Add a side panel with three meter-style gauges labelled readability, strength, and tone. Use a note that S-unit power shortcuts depend on the stated meter calibration and stable path conditions.

## Summary

A successful contact matches pace and procedure to what the other operator can copy. Calling groups tell listeners who should answer; RS and RST separate the quality of reception into useful parts. Q signals shorten specific tasks, while calibrated meter steps offer only a conditional estimate of power change.
