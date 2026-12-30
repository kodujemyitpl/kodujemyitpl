<p align="center">
  <img src="assets/banner.png" width="100%" alt="Full-stack Developer · TypeScript, React, Node.js, PostgreSQL · AI agents and secure AI deployment">
</p>

<p align="center">
  <b><a href="https://kodujemyitpl.github.io/ClaimReel/?lang=en&amp;yt=drOg1MMECHI&amp;t=33">Try the live lab ↗</a></b>
  &nbsp; · &nbsp; <a href="https://github.com/kodujemyitpl/ClaimReel">Source code</a>
  &nbsp; · &nbsp; <a href="https://github.com/kodujemyitpl/ClaimReel/releases/latest">Offline download</a>
  &nbsp; · &nbsp; <a href="https://github.com/kodujemyitpl/kodujemyitpl/blob/main/README.pl.md">Po polsku</a>
</p>

I build full-stack applications with **TypeScript, React, Node.js and PostgreSQL**. I develop **AI agents** and help companies deploy AI securely.

My projects explore two practical questions. How can you spot a model's mistakes? Which decisions should still require human approval?

## Lie Detector Lab

**Can a model get the answer wrong with 82% of its trees in agreement?** Open the [study replay](https://kodujemyitpl.github.io/ClaimReel/?lang=en) and select **06 · Truth**. The first reading shows 83 out of 101 trees voting for the opposite role.

<a href="https://kodujemyitpl.github.io/ClaimReel/?lang=en&amp;yt=drOg1MMECHI&amp;t=33"><img src="https://raw.githubusercontent.com/kodujemyitpl/ClaimReel/main/docs/preview.png" width="100%" alt="Lie Detector Lab playing a 60 Minutes interview with separate voice and pose readings. Click to open the example."></a>

<sub>Player screenshot from the <a href="https://www.youtube.com/watch?v=drOg1MMECHI&amp;t=33s">60 Minutes interview with Dario Amodei</a>. The two readouts count model votes and frames with visible gestures. Neither estimates a person's honesty.</sub>

**Try it yourself.** Open the [interview in desktop Chrome](https://kodujemyitpl.github.io/ClaimReel/?lang=en&yt=drOg1MMECHI&t=33), click **Analyze video** and share the current tab with audio. Prefer a local file? The [offline package](https://github.com/kodujemyitpl/ClaimReel/releases/latest) runs the models on your device.

| Inside the lab | Explore the implementation |
| --- | --- |
| **Sound** | [28 acoustic features](https://github.com/kodujemyitpl/ClaimReel/blob/main/docs/acoustic.js) extracted from two seconds of audio with JavaScript and Web Audio. |
| **Video** | [MoveNet and TensorFlow.js](https://github.com/kodujemyitpl/ClaimReel/blob/main/docs/pose.js) track body landmarks and switch to head geometry on close-ups. |
| **Evidence** | [Review a disputed claim](https://kodujemyitpl.github.io/ClaimReel/?lang=en&view=review) at 00:09. Scrub back to see how the evidence totals change. |
| **Evaluation** | [Reproduce the test](https://github.com/kodujemyitpl/ClaimReel/blob/main/MODEL.md) on 40 held-out participants. Balanced accuracy was **56.9%** in a controlled Indonesian role-play study. |

## Other projects

<table>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="https://kodujemyitpl.github.io/voicelink-demo/">VoiceLink ↗</a></h3>
      <p><b>Interactive prototype · Polish</b></p>
      <p>Explore a clinic check-in from both sides of the desk. Follow a visit form from patient intake to reception. Use fictional data only.</p>
      <a href="https://kodujemyitpl.github.io/voicelink-demo/">Open demo</a> · <a href="https://github.com/kodujemyitpl/voicelink-demo">Repository</a>
    </td>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/kodujemyitpl/RoasForge">RoasForge ↗</a></h3>
      <p><b>Concept · E-commerce</b></p>
      <p>What would an ad budget recommendation look like if it started with store profit? The proposal keeps a human in charge of Google and Meta campaign changes.</p>
      <a href="https://github.com/kodujemyitpl/RoasForge#readme">Read the concept</a>
    </td>
  </tr>
</table>

## Work with me on the lab

A useful bug report can be as small as a browser version, a timestamp and what changed after a seek. I welcome reports in **English or Polish**. Please keep private recordings and personal data off public issues.

[Report a bug](https://github.com/kodujemyitpl/ClaimReel/issues/new/choose) &nbsp;·&nbsp; [Contribute code](https://github.com/kodujemyitpl/ClaimReel/blob/main/CONTRIBUTING.md) &nbsp;·&nbsp; [See automated checks](https://github.com/kodujemyitpl/ClaimReel/actions/workflows/checks.yml) &nbsp;·&nbsp; [Report a security issue privately](https://github.com/kodujemyitpl/ClaimReel/security/advisories/new)
