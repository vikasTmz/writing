# 1. Agentic Graphics

{{embed:agentic-graphics}}

</br>

Let the agent generate an executable graphics program $\Gamma=(\gamma_1,\ldots,\gamma_m)$, where the $\gamma_i$ are program statements that construct geometry, hierarchy, materials, animation, constraints, etc. A compiler/interpreter $\mathcal C$ executes the program: $ B_\Gamma = \mathcal C(\Gamma) $. That state can then be rendered: $I_\Gamma = \mathcal R(B_\Gamma) $.

<!-- The program-level problem uses the same objective:

$$
\Gamma^*\in
\arg\min_{\Gamma:\,\mathcal C(\Gamma)}
\mathcal L(\mathcal C(\Gamma);x)
$$ -->

The agent revises the program through

$$
\Gamma^{(k+1)}
=\mathcal U_\psi\!\left(
x, \{ \Gamma^{(k)},o^{(k)},e^{(k)} \}
\right),
$$

where 
- $o^{(k)}$ contain the execution result, available renderings, and diagnostics for program $\Gamma^{(k)}$, including execution failures.
- $e^{(k)}$ is the evaluation feedback.
- $\mathcal U_\psi$ denotes the revision procedure or the program generation policy.

For GPT6 and other proprietary models, $\mathcal U_\psi$ is not observable. The revision process may involve internal assessments that are not exposed to the user, but we can guide it by augmenting $e^{(k)}$ with explicit evaluation signals. Current research efforts seek to improve the observable quantities: the geometric language available to the agent (the DSL in which the program $\Gamma$ is expressed), the execution and rendering tools (example,  $\mathcal C$ and $\mathcal R$), and the evaluation feedback used to guide revisions.

### Agents are astonishing good at:

- The Pareto frontier of reconstruction vs parsimony tradeooff.
- Fitting/ inferring the parameters of arbitrary geometry representations.
- Semantic decomposition and generating object/ scene heirarchies.

