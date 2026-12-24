We examine the capabilities of *agents* to produce expressive, compact, and editable 3D scenes. Modern agents, equipped with LLMs, VLMs, and coding capabilities, can *reason*, write code, and operate graphics tools to create, edit, and evaluate visual content, using feedback to iteratively refine their outputs.

*We put them to the test on various ill-posed inverse graphics problem.*

{{embed:geometry-slide}}

We give the agent as input a video or multi-view images or a mesh, along with detailed instructions to generate the geometry, appearance, and motion using analytic primitives, parametric curves and surfaces, and procedural functions. The agent accounts for user desired edits when generating these editable, structured shape representations. It exposes interpretable parameters to facilitate edits.
