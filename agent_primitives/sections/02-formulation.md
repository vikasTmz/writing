# Agentic Graphics

A central challenge in visual computing is recovering a scene’s geometry, appearance, and motion from images or videos. This problem is also known as inverse graphics and has been well studied for several decades.

Recent advances in LLMs, VLMs, and coding models offer a new approach. 
<!-- The agent can choose representations, fit their parameters using available tools, and revise the program after inspecting rendered results and testing its controls. -->

{{embed:agentic-graphics}}

</br>

Let the agent generate an executable graphics program $\Gamma=(\gamma_1,\ldots,\gamma_m)$, where the $\gamma_i$ are program statements that construct geometry, hierarchy, materials, animation, constraints, etc. A compiler/interpreter $\mathcal C$ executes the program: $ B_\Gamma = \mathcal C(\Gamma) $. This gives us the output $y=(\Gamma,B_\Gamma)$. That state can then be rendered: $I_\Gamma = \mathcal R(B_\Gamma) $.

<!-- The program-level problem uses the same objective:

$$
\Gamma^*\in
\arg\min_{\Gamma:\,\mathcal C(\Gamma)}
\mathcal L(\mathcal C(\Gamma);x)
$$ -->

Given the input $x$, the agent revises the program through

$$
\Gamma^{(k+1)}
=\mathcal U_\psi\!\left(
x, \{ \Gamma^{(k)},o^{(k)},e^{(k)}\}; \mathcal T
\right),
$$

where 
- $o^{(k)}$ contains the execution result, available renderings, and diagnostics for program $\Gamma^{(k)}$, including execution failures.
- $e^{(k)}$ is the evaluation feedback which assesses fidelity, plausibility, editability, and complexity.
- $\mathcal T = \{ t_1,\ldots,t_n \}$, where each $t_i$ is a callable tool, such as pretrained models, geometry operations, solvers, or renderer $\mathcal R$.
- $\mathcal U_\psi$ denotes the revision procedure or the program generation policy.

</br>

For GPT6 and other proprietary models, the internal implementation of $\mathcal U_\psi$ is unavailable. The revision process may involve internal assessments that are not exposed to the user, but we can guide it by augmenting $e^{(k)}$ with explicit evaluation signals.

Current research efforts seek to improve the observable quantities: the geometric language available to the agent (the DSL in which the program $\Gamma$ is expressed), the tools, and the evaluation feedback used to guide revisions.

**Coding agents are astonishingly at**

- The Pareto frontier of reconstruction / generation vs parsimony tradeoff.
- Fitting and inferring the parameters of arbitrary geometry and motion representations.
- Semantic decomposition and generating object and scene hierarchies.

Modeling 3D geometry, appearance, and motion involves both discrete choices and continuous parameters. These decisions are coupled, making learning and optimization challenging. Agents with visual reasoning and coding capabilities could enable new surface, volumetric, and motion representations—or make older ones practical again—much as advances in autodiff, GPUs, and imaging helped enable NeRFs, GSplats.

</br>

# Past Works

One approach is to optimize a scene representation for each input. Its parameters are adjusted so that rendered views agree with observed images or satisfy a specified objective. Examples include NeRFs [@nerf], GaussianSplats [@gaussian_splatting][@shramko2026spaghetti], IDR [@idr], NeuS [@neus]. Related methods, such as DreamFusion [@dreamfusion][@wang2022scorejacobianchaininglifting], use learned image priors to guide optimization from a text prompt. These objectives can be difficult to optimize, with convergence sensitive to initialization, numerical conditioning, and the choice of optimizer.


{{embed:test-time-optimization}}

Another approach is to train a feed-forward neural network to estimate these parameters. This can be solved through discriminative approaches like DeepSDF [@deepsdf], Occupancy Networks [@occupancy_networks], DUSt3R[@dust3r_cvpr24], VGGT[@vggt] or generative models like Trellis [@trellis], TripoSG [@triposg].

{{embed:feed-forward}}
