# Enterprise AI deployment review

**Marcin Słowiński** · [Profile](README.md) · [Po polsku](OCENA-WDROZENIA-AI.md) · [Contact](mailto:kodujemyit@gmail.com)

I use one question to frame a production decision. **Which actions are we authorizing, for whom, on which data, and under what conditions would we withdraw that authority?**

This is a reusable decision record for a leadership team reviewing an AI system. Adapt the evidence and thresholds to the consequences of the proposed use. Treat a new business unit, data source, model or tool permission as a change worth reviewing.

## 1. Set the scope of the decision

| Ask | Evidence to bring | Accountable role to name |
| --- | --- | --- |
| What outcome justifies funding? | Baseline, target, total operating cost and measurement period | Business sponsor |
| Where does the system have authority? | Business units, data classes, identities, permitted actions and explicit exclusions | Process owner |
| What has actually been evaluated? | Versioned test set, failure severity, results by scenario, unresolved exceptions | Engineering lead |
| Can the system exceed its authority? | Effective permissions, isolation tests, approval records and independent enforcement at each integration | Security lead |
| Can operations contain a failure? | A rehearsed stop procedure, manual fallback, recovery time and escalation contacts | Operations lead |
| Who accepts the remaining exposure? | Outstanding risks, named decision maker, expiry date and review triggers | Accountable executive |

## 2. Compare the options

- **Proceed** within a named scope when the people responsible for that scope accept the evidence and remaining risk.
- **Limit** deployment to the approved population, data or actions. Record which restriction is enforced, how it was verified and who can lift it.
- **Hold** the proposed change when a material boundary cannot be demonstrated. Record the missing evidence, who must supply it and the next decision date.

## 3. Record what changed

> **Illustrative decision — expansion to a second subsidiary**
>
> **Decision.** Continue the existing pilot. Hold the expansion.
>
> **Reason.** The proposed identity can update records outside the new subsidiary. The pilot did not test that identity.
>
> **Evidence required.** A scoped identity, a successful in-scope operation, a rejected cross-subsidiary operation using synthetic data, and a demonstrated way to suspend the integration.
>
> **Next review.** Engineering supplies the test record. Security verifies the boundary. The business sponsor and operations lead reconsider the expansion before access changes.

[AI agent security after revocation · Interactive timeline and 10 acceptance tests](https://kodujemyitpl.github.io/kodujemyitpl/ai-agent-security/)

## 4. Copy this record into the meeting notes

```text
Decision date and accountable sponsor
System, model, tools and versions reviewed
Approved population, data and actions
Explicit exclusions
Business target, baseline and review period
Evidence reviewed and open exceptions
Decision and rationale
Restrictions, responsible owners and due dates
Stop conditions, fallback and authority to restart
Residual risk owner and next review
```

This template reflects my approach. For further reading, the [NIST AI RMF Playbook](https://airc.nist.gov/airmf-resources/playbook/) covers risk management across the AI lifecycle. [OWASP on excessive agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) discusses how permissions and autonomy affect the actions an agent can take.
