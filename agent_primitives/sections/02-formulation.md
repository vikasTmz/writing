# 1. Agentic Graphics

A central challenge in visual computing is recovering a scene’s geometry, appearance, and motion from images or videos, a.k.a. inverse graphics.

One approach is to optimize a scene representation for each input. Its parameters are adjusted so that rendered views agree with observed images or satisfy a specified objective. Examples include Neural Radiance Fields [@nerf] and GaussianSplats [@gaussian_splatting][@shramko2026spaghetti]. Related methods, such as DreamFusion [@dreamfusion][@wang2022scorejacobianchaininglifting], use learned image priors to guide optimization from a text prompt. These objectives can be difficult to optimize, with convergence sensitive to initialization, numerical conditioning, and the choice of optimizer.


{{embed:test-time-optimization}}

Another approach is to train a feed-forward neural network to estimate these parameters. This can be solved through discriminative approaches like VGGT [@vggt], DUSt3R[@dust3r_cvpr24] or generative models like Trellis [@trellis], TripoSG [@triposg].

{{embed:feed-forward}}

Recent advances in language, vision-language, and coding models suggest another approach: generating an executable graphics program tailored to the input and the desired edits. The agent can choose representations, fit their parameters using available tools, and revise the program after inspecting rendered results and testing its controls.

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

