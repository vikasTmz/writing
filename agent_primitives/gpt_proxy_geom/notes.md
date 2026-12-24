## 1 · Agentic graphics: program synthesis
<!-- slide: slide-263 -->

Agentic graphics-program synthesis. Conceptual comparison adapted for the blog, not a measured performance comparison.
Panel (a): a feed-forward model with trained weights phi predicts a scene in its prescribed output family.
Panel (b): theta is optimized under a fixed scene representation B and prescribed objective L. G denotes the target observations. This is a fixed-representation baseline, not a claim that every optimization method has immutable topology or structure.
Panel (c): the coding agent searches over the executable scene program Gamma. C executes it to yield B_Gamma. Views I_Gamma = R(B_Gamma), execution diagnostics, and edit checks inform revisions. Desired edits condition construction of the representation. The program and the editable scene are deliverables. Numerical fitting can occur within this agentic process. The diagram is conceptual and does not claim that any particular automated edit metric or loss is implemented.
The blue accent identifies the agent and program search. Gold identifies optimized parameters in the fixed-representation baseline. Teal identifies desired edits, editable output, and evaluation feedback. These meanings are always accompanied by text.
Sources: sections/01-introduction.md and sections/02-formulation.md of this blog, as read December 6, 2026. Cho et al., Agentic Geometric Perception, Figure 2 and related work: https://arxiv.org/pdf/2612.06322 . The paper searches over inference procedures; this adaptation focuses on synthesizing scene representations and edit controls.
All text, formulas, boxes and connectors are native DeckWerk objects. No web component or flattened figure image.

Related-work references (verified 2026-12-11). Dates use the conference/journal publication year when verified, otherwise the preprint year. Full sources:
- NeRF: Representing Scenes as Neural Radiance Fields for View Synthesis. B. Mildenhall et al. (2020). https://www.matthewtancik.com/nerf
- Multiview Neural Surface Reconstruction by Disentangling Geometry and Appearance. L. Yariv et al. (2020). https://lioryariv.github.io/idr/
- NeuS: Learning Neural Implicit Surfaces by Volume Rendering for Multi-view Reconstruction. P. Wang et al. (2021). https://arxiv.org/abs/2106.10689
- Instant Neural Graphics Primitives with a Multiresolution Hash Encoding. T. Müller et al. (2022). https://nvlabs.github.io/instant-ngp/
- DreamFusion: Text-to-3D using 2D Diffusion. B. Poole et al. (2023). https://openreview.net/forum?id=FjNys5c7VyY
- 3D Gaussian Splatting for Real-Time Radiance Field Rendering. B. Kerbl et al. (2023). https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/
These methods fit scene-specific parameters at test time. Instant-NGP is an accelerated representation/encoding framework; its NeRF use fits each scene. 3D Gaussian Splatting also changes primitive count through density control. DreamFusion uses a learned diffusion prior within scene optimization.

---

## 2 · Agentic graphics: program synthesis copy
<!-- slide: slide-clu3e9e8 -->

Agentic graphics-program synthesis. Conceptual comparison adapted for the blog, not a measured performance comparison.
Panel (a): a feed-forward model with trained weights phi predicts a scene in its prescribed output family.
Panel (b): theta is optimized under a fixed scene representation B and prescribed objective L. G denotes the target observations. This is a fixed-representation baseline, not a claim that every optimization method has immutable topology or structure.
Panel (c): the coding agent searches over the executable scene program Gamma. C executes it to yield B_Gamma. Views I_Gamma = R(B_Gamma), execution diagnostics, and edit checks inform revisions. Desired edits condition construction of the representation. The program and the editable scene are deliverables. Numerical fitting can occur within this agentic process. The diagram is conceptual and does not claim that any particular automated edit metric or loss is implemented.
The blue accent identifies the agent and program search. Gold identifies optimized parameters in the fixed-representation baseline. Teal identifies desired edits, editable output, and evaluation feedback. These meanings are always accompanied by text.
Sources: sections/01-introduction.md and sections/02-formulation.md of this blog, as read December 6, 2026. Cho et al., Agentic Geometric Perception, Figure 2 and related work: https://arxiv.org/pdf/2612.06322 . The paper searches over inference procedures; this adaptation focuses on synthesizing scene representations and edit controls.
All text, formulas, boxes and connectors are native DeckWerk objects. No web component or flattened figure image.

Related-work references (verified 2026-12-11). Dates use the conference/journal publication year when verified, otherwise the preprint year. Full sources:
- pixelNeRF: Neural Radiance Fields from One or Few Images. A. Yu et al. (2021). https://alexyu.net/pixelnerf/
- LRM: Large Reconstruction Model for Single Image to 3D. Y. Hong et al. (2024). https://arxiv.org/abs/2311.04400
- DUSt3R: Geometric 3D Vision Made Easy. S. Wang et al. (2024). https://europe.naverlabs.com/research/publications/dust3r-geometric-3d-vision-made-easy/
- VGGT: Visual Geometry Grounded Transformer. J. Wang et al. (2025). https://vgg-t.github.io/
- Structured 3D Latents for Scalable and Versatile 3D Generation. J. Xiang et al. (2025). https://openaccess.thecvf.com/content/CVPR2025/papers/Xiang_Structured_3D_Latents_for_Scalable_and_Versatile_3D_Generation_CVPR_2025_paper.pdf
- TripoSG: High-Fidelity 3D Shape Synthesis using Large-Scale Rectified Flow Models. Y. Li et al. (2025). https://arxiv.org/abs/2502.06608
Scope of the feed-forward comparison: DUSt3R predicts pairwise pointmaps with a feed-forward network, while its multi-view pipeline also uses global alignment optimization. TRELLIS and TripoSG use iterative generative sampling, not a single neural-network pass; they are examples of pretrained generative inference without per-instance gradient-based scene fitting.

---

## 3 · Agentic graphics: program synthesis copy copy
<!-- slide: slide-pyp6m8t8 -->

Agentic graphics-program synthesis. Conceptual comparison adapted for the blog, not a measured performance comparison.
Panel (a): a feed-forward model with trained weights phi predicts a scene in its prescribed output family.
Panel (b): theta is optimized under a fixed scene representation B and prescribed objective L. G denotes the target observations. This is a fixed-representation baseline, not a claim that every optimization method has immutable topology or structure.
Panel (c): the coding agent searches over the executable scene program Gamma. C executes it to yield B_Gamma. Views I_Gamma = R(B_Gamma), execution diagnostics, and edit checks inform revisions. Desired edits condition construction of the representation. The program and the editable scene are deliverables. Numerical fitting can occur within this agentic process. The diagram is conceptual and does not claim that any particular automated edit metric or loss is implemented.
The blue accent identifies the agent and program search. Gold identifies optimized parameters in the fixed-representation baseline. Teal identifies desired edits, editable output, and evaluation feedback. These meanings are always accompanied by text.
Sources: sections/01-introduction.md and sections/02-formulation.md of this blog, as read December 6, 2026. Cho et al., Agentic Geometric Perception, Figure 2 and related work: https://arxiv.org/pdf/2612.06322 . The paper searches over inference procedures; this adaptation focuses on synthesizing scene representations and edit controls.
All text, formulas, boxes and connectors are native DeckWerk objects. No web component or flattened figure image.

---

## 4 · 4DCodeBench: Watch one task
<!-- slide: slide-xdna6okr -->

4DCodeBench: Watch one task. Original interactive presentation by the 4DCodeBench authors: https://4dcodebench.com/demo-pasta/index.html . Project: https://4dcodebench.com/ . Retrieved December 11, 2026. This is an attributed local copy of their demo, not a result of this blog project.

Press Play in presentation mode. Pause, Restart and timeline scrubbing are retained. Playback pauses when leaving the slide. Local videos, posters and fonts are bundled for offline use. The interface has a dark-theme adaptation; original video pixels are unchanged.

Editable web source: assets/web/4dcodebench-pasta-dark.html. Assets, upstream source and adaptation details: assets/web/4dcodebench-pasta/. Use slide-agent web replace to update the staged web component after editing the source.

---

## Slide 5
<!-- slide: slide-rmhsrddg -->

The input video is the original scan light-orbit video. The three wireframe views show original scan triangles: a skull close-up, a short tail segment, and a crop around a femur. Rendering changes the display material only. Crops select existing faces without decimation, subdivision or remeshing. Source geometry and rendering scripts are stored in slide5_mesh_task. The task is to improve the reconstruction/parsimony tradeoff while retaining meaningful editability; these are goals, not a claim of achieving exact reconstruction. Expressivity refers here to the ability of the chosen primitives and procedures to capture the scan’s shape.

---

## Slide 6
<!-- slide: slide-ll97u31u -->

Modeling vocabulary from Section 3 of editable_mesh_decomposition_agent_guide.md. These are illustrative examples, not a mutually exclusive taxonomy and not reconstructions of the T-Rex.
Analytic solids: the shown boundary is an ellipsoid with semiaxes a_i > 0. The inequality defines its occupied solid.
Superquadrics: the shown p=4 surface is the symmetric-exponent superellipsoid subfamily. A general superellipsoid allows independent latitude/longitude exponents; the compact equation deliberately illustrates one subfamily. p>0, a_i>0. p=2 gives the ellipsoid.
Profile sweep: s follows the centerline c, u traverses a planar profile p=(a,b,0), and R(s) is an orthonormal moving frame. The example has variable radius and an asymmetric profile. Rose rings show section curves and the centerline. It is a profile sweep, not the union of a moving 3D solid.
Ribbon: u is in [-1,1], w(s)>0 is half-width, and b(s) is the transverse unit direction. c(s) is the centerline. The visual is an unthickened ruled ribbon surface. Gold marks the centerline; transverse segments show width.
Spline surface: P_ij are a control net, N_i and N_j are one-dimensional basis functions. The visual is a bicubic Bezier patch (the single-span clamped cubic B-spline case), with Bernstein basis on [0,1]. Gold points and segments are its actual 4x4 control net. White curves are parameter isocurves. The control net need not lie on the surface.
Implicit models: f is a scalar field and S its zero level set. The shown metaball surface comes from blended compact radial fields, with threshold absorbed into f. It is not assumed that f is a signed distance function.
CSG: the image demonstrates solid difference C=A\B using a block and a cylindrical cutter. The translucent rose cylinder shows B, and the hole belongs to the resulting A\B. Union and intersection are other operations in this family. Blender evaluates the Boolean on discretized meshes.
Deformation: D_theta maps reference positions to new positions. The visual uses a constant-curvature bend of a block; the pale wire block beside it is the original shape. Theta controls the bend. A deformation operator is not compression by itself; the base must be counted.
Procedural repetition: P is one shared prototype; T_k specifies each placement, rotation and optional scale. The example places nine copies along a curve with a taper. The displayed union is a set-theoretic assembly, not necessarily a welded Boolean output.
Parametric curves/surfaces: gamma:I->R^3 maps one scalar parameter to a space curve; S:U->R^3 maps a two-dimensional domain U subset R^2 to a surface. The illustration shows a helix and a partial torus with two families of isoparametric curves. This umbrella class includes many preceding families.
All visuals are headless Cycles GPU renders from editable procedural Blender geometry. Source: modeling_vocabulary/scripts/render_examples.py; scene: modeling_vocabulary/modeling_vocabulary.blend. Equations and explanation text remain native editable DeckWerk elements.

---

## Slide 7
<!-- slide: slide-104 -->

One combined full-skull edit video. The mandible and upper-skull control sequences run concurrently. Five mandible stages and six upper-skull stages each move rest to minimum to maximum to rest over four seconds. The mandible rests during the final upper-skull stage. Mirror edits remain enabled for the mandible. The full original fossil scan is present, with no segmentation, cropping of geometry, decimation or mesh changes. A wider fixed camera shows the skull and nearby neck, ribs, shoulders and parts of the legs. Scan alpha fades from 1 to 0.05 over 1.5 seconds, followed by a one-frame proxy reveal. The model and two slider videos share a 26-second, 416-frame loop at 16 fps and the full-skull-edits sync group. Slider samples are identical to the keyed Blender values. Source scene: full_skull_proxy/scene/trex_full_skull_proxy.blend, unchanged. Animation scene, scripts, samples and validation: full_skull_proxy/combined_edit_video/. Source scan: Tyrannosaurus Rex skeleton by Rigsters, CC BY 4.0, https://sketchfab.com/3d-models/tyrannosaurus-rex-skeleton-77e21c4e5d65468bbe11780ae0557b95 .

---

## Slide 8
<!-- slide: slide-8qx4ipie -->

---

## Slide 9
<!-- slide: slide-16dcug5y -->

Added the existing headless render of one actual upper tooth proxy beside the tooth equations. The illustration shows the fitted crown surface, sampled elliptical sections, and its curved centerline. The source is the tallest stored upper crown from Skull Controls in full_skull_proxy/scene/trex_full_skull_proxy.blend. Render source: full_skull_proxy/slide4/scripts/render_primitives.py; asset: assets/skull_primitives_tooth_sweep.png. It is a separate editable image object; no source geometry was modified.
Geometry definitions restored alongside the three parameter expressions. Each stage now has a single defining equation: section sampling, generic corrected sweep, finite cutter extrusion, Boolean subtraction, and boundary plus separate rigid crowns. The tooth rigid-placement equation defines the T_i used in the assembly. The input is again M=(V,F). u_i is agent-chosen sampling; the free coordinate v remains neutral. Sweep symbols suppress arguments: c=c(u), R=R(u), p=p(u,v), Delta=Delta(u,v). Generic p and domains D_j combine fitted/chosen ingredients as documented below. Short repetitive fit/choose captions were replaced by concise definitions, and detail headings removed to retain open spacing. This supersedes the earlier note saying these equations were removed.
Simplified visual slide: only three parameter-bearing expressions remain. The section-sampling, input mesh, generic sweep, set Boolean, and rigid-attachment equations were removed to reduce density. Images and numbered captions explain the construction sequence. Gold remains numerical fit; blue remains agent choices. Uncolored left-hand sides and independent variables name the resulting objects and evaluation coordinates.
The B-spline expression shows only the additive fitted correction to the sweep, not the full bone surface. r=1..17 and s=1..11 in the implementation. The tooth equation retains the fitted axis and taper functions and chosen ellipse axes. Fits use chosen priors, constraints and endpoints.
For the displayed fitted aperture formula, phi_0=1, phi_(2m-1)=cos(m theta), phi_(2m)=sin(m theta), m=1..5. Eleven fitted coefficients alpha_jk parameterize log radius. This is a compact restatement of the previously fitted lateral Fourier contours, not a new fitting method. The formula applies to fitted lateral openings only; preserved lateral priors use chosen Catmull-Rom outlines and the two dorsal openings use chosen ellipses. The cutter image contains all opening classes; its general caption remains extruded contours. The fitted-radius formula does not claim every opening is Fourier-fitted. The profile center is also agent-chosen. Details and construction choices remain in the existing notes below.
Provenance classification is by how a quantity was obtained: gold = numerical measurement/fitting, blue = chosen by the agent, white = derived geometry. Input mesh data, free coordinates and indices are unclassified. These classes replace the previous purpose-based distinction between scan-guided choices and construction choices.
The agent chose the spine guides c and coordinate frame R. The profile p is derived from both numerically measured/bounded lateral widths and agent-chosen silhouette guides, so p stays neutral and its caption names both sources. The correction Delta is derived from numerically fitted coefficient vectors d_rs and agent-chosen cubic basis families, dimensions and knots B_r,B_s. Regularization, bounded displacement and damping are chosen settings; gold does not imply a fit without priors.
D_j is a filled domain derived from a boundary. By opening, boundary data are either fitted lateral Fourier coefficients with chosen seed centers, or agent-chosen preserved outlines/dorsal ellipses. The neutral D_j symbol and split gold/blue caption avoid claiming every aperture was numerically fitted. Extrusion normals and bounds are chosen. Tooth d_i,a_i,b_i are scan-measured/fitted axis and taper functions under chosen tooth identity, endpoint, prior and constraint decisions. Rest attachment A_i^0 is chosen at a source-aligned root station; A_i,Q_i are derived during edits. White surface and solid outputs are evaluated from these definitions. This classification describes rest reconstruction, not runtime slider updates; B-spline fit coefficients remain fixed during slider deformation.
Mathematical annotations added to the user-rearranged five-image construction layout. Section curves are isoparametric slices gamma_i(v)=S(u_i,v); dots are actual sampled vertices, not Bezier handles. The visible longitudinal lines are v=constant curves of the same parameterization. S=c+Rp+Delta describes a variable asymmetric profile sweep with the stored damped cubic tensor B-spline fit correction Delta=sum_i sum_j B_i(u)B_j(v)d_ij, with 17 by 11 vector coefficients. The closed outer/inner wall profiles and end caps bound the bone solid Omega_0; extra nasal/brow sweeps are included in Omega_0. Displayed surfaces are sampled into polygons in Blender.
The twelve cutters H_j are finite extrusions of filled planar regions D_j along unit plane normals n_j, including caps. Selected lateral boundaries use log rho_j(theta)=a_j0+sum_{k=1}^5(a_jk cos(k theta)+b_jk sin(k theta)), with local contour o_j+rho_j(theta)(cos(theta)e_1+sin(theta)e_2). Preserved lateral priors use periodic Catmull-Rom contours, and the two dorsal outlines are ellipses. Thus the extrusion equation applies to every actual cutter, rather than incorrectly describing them all as fitted Fourier curves. Boolean subtraction operates on the sampled watertight solids; the equation is the ideal set construction. It is not an analytic Boolean evaluator on the smooth parameterizations.
The final displayed surface is the bone boundary together with separate capped tooth surfaces T_i. The overbar q_i denotes the tapered elliptical sweep plus its end caps, not closure without caps. a_i,b_i are interpolated taper radii and d_i is the interpolated fitted crown axis. A_i,Q_i define each entire tooth's rigid placement, so tooth geometry and count are unchanged by shape edits. No claim that teeth are fused to bone. The scan equation describes its original triangle representation. See slide 6 for the expanded fitting basis and feature definitions.
Upper-skull visual construction only. Read the top row left to right, follow the downward arrow, then the bottom row right to left: sampled cross-section curves and longitudinal curves; uncut swept surface; aperture profile outlines; extruded cutter volumes; cutters intersecting the uncut sweep; finished Boolean difference with rigid teeth. Cyan solids are the exact twelve cutter meshes stored on Skull Controls (part=1, feature_id=1 through 12): five lateral apertures plus one dorsal aperture on each side. Their coordinates, shape, length and relative positions are unchanged. Gold highlights one actual cap profile and selected sampled vertices. The volumes are subtracted from the swept bone, never unioned with it. Teeth remain separate rigid primitives and are shown in the finished result. The scan wireframe remains the original reference. Profile dots are sampled geometric vertices, not Bezier tangent handles or exposed spline-coefficient controls. All illustration renders use copies and leave the source scene unchanged. Source: full_skull_proxy/scene/trex_full_skull_proxy.blend. Illustration scripts and editable scene: full_skull_proxy/slide4_upper_boolean/. Source scan: Tyrannosaurus Rex skeleton by Rigsters, CC BY 4.0, https://sketchfab.com/3d-models/tyrannosaurus-rex-skeleton-77e21c4e5d65468bbe11780ae0557b95 .

---

## Slide 10
<!-- slide: slide-a3dkyzrz -->

Layout revision: preserves template slide 12's reference column at left and right-hand construction sequence, with four independent primitive blocks. No shared equation crosses primitive boundaries. Read (a) tube and (b) bone components in the lower row, (c) vertebral assembly at upper right, and (d) full tail at upper left. Source wireframe is rolled 65 degrees in the slide solely to use the reference column; its aspect ratio and source geometry are unchanged. All images, text, equations and arrows remain separately editable.
The tube equation is specialized to the actual circular profile shown in slide 1 (Tube ellipticity=1, Tube asymmetry=0). r0 denotes the chosen taper multiplied by the current Tube radius scalar. The general asymmetric/elliptical tube definition remains in the earlier detailed notes; no claim is made that arbitrary profile controls leave it circular. c_lambda derives from the fitted c0 under the pose/length graph. Bone formulas suppress the longitudinal argument s, and c_k includes the chosen bend profile at the current shape-control setting. Normal frames are derived, not separately fitted. Bar X means lateral sweep plus end caps. V_i is an assembly of overlapping surfaces, not a Boolean fusion. D_ik incorporates the authored regional size table and current radius/size controls. R_i is the station orientation, and u_i comes from the authored station remapping. Numerical fitting provenance remains unchanged.
TAIL PROXY BREAKDOWN, adapted from slide 12 rather than forcing the skull-specific construction stages.
Identity: slide 1 references assets/trex_tail_edits.61353ebc.webm, whose SHA-256 matches tail_proxy_v2/edit_video/trex_tail_edits.webm. Illustration geometry was extracted from tail_proxy_v2/edit_video/trex_tail_edits.blend at frame 25, the revealed rest pose. Length=1, pose controls=0, Tube radius=.48, Vertebra size=1, all component shape defaults=1, Tube ellipticity=1 and Tube asymmetry=0. The source scene is not saved or modified. Input view retains 57,876 original tail-region scan triangles; cropping occurs only on an illustration copy without decimation/remeshing. Scan and final-tail renders use the same orthographic view and bounds. Component colors and exploded translations are explanatory presentation choices.
GEOMETRY. There is one continuously swept guide tube plus N repeated vertebral assemblies. Each vertebra uses nine independently capped sweep pieces: centrum 1; neural arch left/right plus dorsal spine 3; transverse processes 2; chevron branches 2 plus stem 1. Four groups share anatomical scale fields. At rest N=36, hence 324 capped bone pieces plus one tube. This is overlapping geometry, not a watertight Boolean union. X in the shared equation parameterizes the lateral surface; bar X_k includes caps. X_0 in the assembly equation denotes the capped tube surface. The union is a set/assembly of these surfaces, not a Blender Boolean modifier.
SWEEP EQUATION. For bones, the centerline and radii are piecewise cubic Hermite interpolants of compact authored knot tables. c includes the authored bend profile multiplied by its UI control. h(s)=Bone asymmetry times the authored third-harmonic amplitude. w(s)=Centrum waist times the authored waist profile (zero on non-centrum pieces). Frames are recomputed from the deformed tangent and a chosen nonparallel reference vector. For the tube, c=c_lambda is the posed and length-normalized fitted curve; a=r_prior times Tube radius; b=a times [1+(Tube ellipticity-1)(1-s/2)], h=Tube asymmetry times (1-s), w=0. At the displayed rest pose the tube is circular: a=b, h=w=0. The two profiles therefore use the same sweep vocabulary but different parameter priors and frames. Bone grids have 25x32 samples per piece; tube grid 257x32 plus caps. Coordinates s and theta are evaluation parameters, not learned quantities; the tube's curve sampling is normalized arc length, while component s need not be arc length.
PLACEMENT. T_ik maps component k at station i into the shared curve frame: c_lambda(u_i) is the attachment, R_i aligns X to tangent with a world-up dorsal rule, and D_ik is the component-specific anatomical diagonal scale, with edits. There is no rotation-minimizing frame claim. Tube radius rescales the two transverse dimensions relative to .48 while keeping longitudinal extent and anchors fixed; Vertebra size applies independently. u_i comes from the authored nonuniform rest station remapping. N(L)=max(4,round(36L)); L is the Length UI value. The assembly diagram suppresses the common rigid world transform/root translation.
POSE. In root-relative coordinates the inherited posed curve adds (B*s^2+W*s*sin(pi*s))*side + (D*s^2+A*s*sin(pi*s))*up to rest c0, then scales uniformly about the root so arc length equals L*rest_length. B,D,W,A are Side bend, Lift/droop, Side wave and Arch. Thus edits reevaluate the node graph, not refit a spline to new scan data.
PROVENANCE. Gold c0 denotes the numerically fitted rest centerline: selected centrum cross-section samples, bounded/filtered using manually selected source-view seeds, followed by smoothing splines. It is a fit under authored region/seed/smoothing assumptions. The tube taper, nonuniform station list and regional size table are explicit authored source-guided choices in tail_proxy/scripts/build_scene.py; they are not newly optimized in v2. All v2 bone centerline/radius/harmonic Hermite tables are authored, including waist and bend priors. No new reconstruction-loss optimization occurred in v2. D_ik is derived from these size priors and current controls, so it remains neutral in the placement formula. Blue constants 36 and 4 are authored station-count choices; L is a UI input. Normal frames are derived from the relevant tangent rule. A more expressive profile does not by itself establish smaller scan error.
Sources: tail_proxy/scripts/fit_tail.py; tail_proxy/scripts/build_scene.py; tail_proxy_v2/scripts/build_scene.py; tail_proxy_v2/scripts/radius_coupling.py; tail_proxy_v2/diagnostics/sweep_profiles.json; tail_proxy_v2/edit_video/animation_samples.json. Editable illustration scene and render/build scripts: tail_proxy_v2/slide2_breakdown/. Source scan: Tyrannosaurus Rex skeleton by Rigsters, CC BY 4.0, https://sketchfab.com/3d-models/tyrannosaurus-rex-skeleton-77e21c4e5d65468bbe11780ae0557b95 .

---

## Slide 11
<!-- slide: slide-90 -->

---

## Slide 12
<!-- slide: slide-khij9xxi -->

Notes
Slide 6 explains leg_proxy_v3. Geometry figures are direct headless Blender renders, and the paths come from evaluated native FOOT TARGET objects in the saved WALK and RUN scenes. The original scan is untouched. The scan illustration retains original triangles inside a bounded leg region grown by .08 scene units from inherited leg samples, with z<2.53 and an anatomical bounding box; it is cropped only for illustration. The thin rings and dots are actual control-cage section samples, not Bezier handles. Guides sit on the sampled cage, so Catmull-Clark subdivision can place the rendered surface slightly inside them. The pale rigid assembly exposes the actual hip/knee/ankle/ball/toe chains with added illustrative spheres and lines. There are 40 separate bone pieces, 20 per side. The assembled set is not a Boolean fusion.

Geometry definitions and provenance
s is the longitudinal sample parameter and theta the angular parameter. The authored centerline c_auth is a PCHIP curve through manually selected anatomical guide points. v3 adds a cubic Bernstein correction sum B_j(s)d_j, with 4 fitted vector coefficients for accepted bones. Unchanged bones have zero correction. The frame e1,e2 is inherited from the authored axis using a fixed reference-vector rule, and is not re-fitted to the corrected tangent. Consequently the general sweep planes need not be normal to the corrected curve. B_j=binomial(3,j)s^j(1-s)^(3-j).
phi=(1,cos(theta),sin(theta),...,cos(K theta),sin(K theta)); K=5 for the long-bone/metatarsal/tarsal sweeps, K=3 for toe phalanges and claws. The displayed tilde-r denotes the unbounded Fourier profile model; r denotes its bounded radius used for geometry. Alpha coefficients are fitted with regularized radial least squares. v2 couples neighboring sections robustly, v3 additionally fits bounded centerline/radial-scale corrections to bidirectional subdivided-surface correspondences. The radial Bernstein factor in v3 is absorbed into alpha(s) at the sampled rings. Radii also undergo authored bounds and terminal tapering, so the compact series is the profile model before those bounds; the displayed bone uses sampled profiles, caps, and one Catmull-Clark subdivision level. It is not an exact analytic Fourier surface after subdivision. Section counts, harmonic order, fitting regularization, radius bounds, segmentation and original anatomical landmarks are chosen by the agent. Gold means fitted numerically under these choices. Blue denotes authored guides, basis functions or motion parameters; derived frames and rigid transformations stay neutral. R_b and p_b come from the joint rig, including rest-frame conversion.

Animation
The plotted curves are the LEFT foot target of the standard WALK and RUN presets, sampled at 361 phase positions including closure. The right foot follows the same spatial curve at an offset, in another lateral plane, and is not separately projected here. This is an in-place anatomical frame with Travel=0, not a trajectory relative to the moving pelvis. The horizontal common offset .08 and each curve's constant contact target height z0 are removed for plotting. Equal horizontal and vertical plot scale, no amplification. p in [0,1), stance p<d, swing p>=d. WALK: A=.65,H=.20,d=.64; RUN: A=1.10,H=.44,d=.38. These are preset engineering choices, not estimated from motion capture. Editable vector paths are periodic cubic interpolants of the actual evaluated Blender samples. They visually approximate the evaluated polynomial trajectories. Native tangent arrows indicate progression; the stance line runs backward and the raised swing returns forward. The apparent small fore/aft overshoot at swing endpoints follows the C2 velocity-matching construction.
The shown x formula omits the fixed .08 offset. A=(.65+.45r)*Stride, H=(.20+.24r)*Foot clearance, d=clamp(.64-.26r+Stance bias,.26,.82), where r is Walk / Run. Q is quintic smoothstep, while the vertical clearance envelope has degree six. Position, velocity and acceleration match stance at both ends for constant parameters. The video integrates cadence into unwrapped phase; its animated run uses Stride=1.1 and Foot clearance=1.1, whereas the plotted RUN is the standard unit-control preset. The curve therefore illustrates the same function family, not every changing frame in the edit video.
Foot roll maps the plotted target q_foot to the ankle a=q_foot+R_foot(ankle_rest-ball_rest). IK uses fixed thigh/shin lengths and a knee pole target to resolve the bending plane. Full IK stays active throughout Motion 0..1, with rest pole angles numerically calibrated. Gait additionally uses smooth foot roll, inverse toe-root transforms, swing toe curl, and support-timed sinusoidal pelvis motion; these are omitted from the primary formulas for space. No dynamic-force simulation or biomechanical validation is implied.

Sources
leg_proxy/scripts/fit_legs.py and build_scene.py; leg_proxy_v2/scripts/refit.py and improve_scene.py; leg_proxy_v3/scripts/align_geometry.py and build_scene.py; leg_proxy_v3/diagnostics/leg_fit.json; leg_proxy_v3/scene/trex_leg_proxy.blend. Illustrations and path samples: leg_proxy_v3/slide6_breakdown/scripts/render_assets.py and diagnostics/foot_paths.json. Source fossil: Tyrannosaurus Rex skeleton by Rigsters, CC BY 4.0, https://sketchfab.com/3d-models/tyrannosaurus-rex-skeleton-77e21c4e5d65468bbe11780ae0557b95 .


3D trajectory render (December 7)
Left panel: walk. Right panel: run. Both show the actual leg_proxy_v3 rig at half speed, in an in-place anatomical frame (Travel=0). Mint traces the left foot ball joint, gold traces the left knee. Matching spheres are attached to the evaluated joint positions. Pale rods connect hip, knee, ankle and foot ball, revealing articulation through translucent fitted bone surfaces. The right leg is faint context. Curves contain 4 evaluated samples per original frame and close over one gait period. Video samples at half-frame increments, encoded at 24 fps; walk loop 4 seconds and run loop 2.5 seconds. The foot path is the actual articulated foot-ball trajectory; knee motion is the IK result. No text annotations or equations are used in this motion section. Original scene and all other slides are unchanged.

---

## Slide 13
<!-- slide: slide-9itsdizd -->

---

## Slide 14
<!-- slide: slide-1jccacdx -->

Front bumper cover. The coordinate u runs across the nose and v runs down the cover. A curved patch wraps across the nose and bulges outward through its middle. The Impact shape key scales a prescribed displacement field. The lower edge ripples and the front corner folds back. Each face has a break threshold bᵢ. Lower faces generally drop out first, exposing the separate beam. The top strip and outer ends have thresholds above the slider maximum. Source: body_model/scripts/build.py, bumper and endpt.

Windshield. A slightly bowed surface spans the cowl and roof header. The model maps 112 clipped Voronoi cells onto that surface. The vertices follow the opening as it deforms. Blender removes a shard when Damage exceeds its stored threshold. G(D) is the surviving glass at that slider value.

Roof construction. In local scan units, u runs from 0 at the rear to 1 at the front and v runs from −1 to 1 across the car. With x_r = −1.23 + 0.18v² and x_f = 4.99 − 0.34v², the clean patch has x₀ = (1−u)x_r + u x_f and y₀ = 2.18v. The height equation on the slide gives a parabolic crown across the car, a shallow longitudinal arch, and a lowered rear edge. The script samples 39 × 33 vertices and solidifies the panel to 0.045 scan units.
Roof deformation. The target uses x₁ = x₀ + 0.14u²(1−v²) and y₁ = y₀. At the shifted horizontal position, the script interpolates a height field built from median heights of the 19 nearest blue-painted scan samples at each grid node. It clamps the height correction to ±1.92 scan units and reduces the correction where scan coverage is sparse. Blender stores the resulting vertex positions in the Impact shape key. D scales each displacement from the clean patch: 0 restores the clean shape, 1 reproduces the fitted fold, and 2 doubles the offset. Sources: body_model/scripts/build.py (sample, mesh, deck, roof patch) and fit.py (roof field).

Slide 7 demonstrates the master Damage control. The animation here shows the assembled procedural car. Each row to its right isolates the same part from a fixed camera at the three indicated values. Damage 0 is a reconstructed intact state, 1 is fitted to the observed wreck, and 2 extrapolates beyond it.

Body panels keep corresponding vertices on their parameter grids. With other controls neutral, P(D) = P_clean + D (P_fit − P_clean) before the chassis transform. Roof, bonnet and side panels have separate displacement fields. The grid drawn on the roof makes the correspondence visible. The windshield’s cell boundaries are also shown to explain how the model removes whole faces. The front bumper demonstrates both operations on one surface.
The wheel has separate local deformation and placement controls. Its revolved profile supplies radius and angle, which let shape keys compress the lower tire and bend a local sector of the rim. The highlighted left rear wheel is rigidly positioned along an authored path through the window; only the endpoint is fitted. As an axle loses support, the chassis translates and pitches as a unit. The path and fracture patterns describe a repeatable edit, not a physical crash simulation.
Loose fragments use individual appearance thresholds. Cabin fragments and cowl litter can appear by the scan state; exterior ground litter appears above 1. The materials blend projected surface color, roughness and mottled oxidation. The geometry studies use flat diagnostic materials. All part images show evaluated Blender geometry from Hatchback_ParametricEdit.blend.

Sources: body_model/scripts/build.py (deck, mesh, glazing, bumper), details.py (wheel_keys, cabin_transfer, debris_object, chassis support heights, finish wear), and body_model/damage_video/damage-values.json. Reference wreck: Renafox, Destroyed Car 07 (Raw Scan), CC BY 4.0, https://sketchfab.com/3d-models/destroyed-car-07-raw-scan-916b51c7e5644eb2a6c9b3797ebb08cf

---

## Slide 15
<!-- slide: slide-wl4jec1e -->

---

## Slide 16
<!-- slide: slide-x22btdia -->

---

## 17 · OLD STUFF
<!-- slide: slide-6dzv96oc -->

---

## Slide 18
<!-- slide: slide-r4ovt0fa -->

Radius: default 0.14766194, minimum 0.100, maximum 0.170. Zero edit means the scan-aligned default. Scan alpha fades 1 to 0.05 in 1.5 seconds, followed by a one-frame proxy reveal and a five-second radius sweep. Native bone lengths, shoulder anchor and five sphere contacts are preserved. Source scan: Löwe by noe-3d.at, Sketchfab, CC-BY-NC-4.0. https://sketchfab.com/3d-models/lowe-4afeca000f444619ad581a30aa4fd17e ; https://creativecommons.org/licenses/by-nc/4.0/

---

## Slide 19
<!-- slide: slide-f4eaxfli -->

---

## Slide 20
<!-- slide: slide-0wefw680 -->

---

## Slide 21
<!-- slide: slide-vt01e3w4 -->

---

## Slide 22
<!-- slide: slide-242 -->

REUSABLE GEOMETRIC BREAKDOWN TEMPLATE
Duplicate this slide before filling it. Retain this blank master at slide 12. Replace bracketed title, captions, and text. Each dashed frame is a separate native image placeholder: replace its image asset and remove its overlaid bracketed slot label. Use transparent headless renders of the actual procedural model, not invented diagrams. Keep the input scan as reference, show the final proxy, and illustrate intermediate constructions with section curves, sampled points and any actual cutters. Use the detail inset for a tooth, joint, fastener, vertebra, or another repeated/rigid primitive. Preserve image aspect ratios. Use comparable camera orientations where the construction sequence benefits from alignment.
Stage layout follows source slide 4: (a) curves/sections, (b) base surface, (c) local feature primitives, (d) composition, (e) attached detail, (f) final assembly. Rename/reorder/remove optional stages for the target part; Boolean cuts and rigid attachments are not mandatory. The displayed C,S,H,q,G and operators O,A are schematic placeholder signatures, not claims about an implemented model. Replace them with the actual defining equations. If geometry is an open surface, do not label it as a solid. If a union is only an assembly of separate surfaces, do not claim a watertight Boolean union. The q_i attachment equation is a rigid-placement example; replace it if the actual attachment deforms.
Use gold #FFD166 for quantities obtained by numerical fitting/measurement and blue #8BCAFF for agent-chosen quantities, including scan-guided manual priors and construction settings. Eta and theta are placeholder parameter vectors for chosen and fitted quantities, respectively. They are NOT UI edit controls unless the implementation exposes them. Leave derived quantities neutral. Explain mixed provenance briefly or split its ingredients; do not mark all contour types as fitted if some retain chosen priors. Distinguish rest fitting from runtime slider deformation; do not imply coefficients are refitted on every edit unless verified.
Keep one overall defining equation per stage, at most one short parameter expression per relevant family, and only essential symbol definitions. Replace the key-fitting and feature-definition prompts, or delete those objects. Move detailed fitting methods, source paths, numerical settings, source credits and limitations to notes. Use native editable text and math, with independently movable image objects. Match Roboto Mono, the dark background and restrained caption colors of slide 4. Headless-render and visually verify the completed slide, then validate text/math/overflow via slide-agent. Do not edit deck.json. This template is a native DeckWerk slide, not a Codex Template Gallery package.
Reference: slide 4 of this DeckWerk project, as inspected on 2026-12-06. Its fitted-vs-chosen legend, reference-to-proxy composition and stage arrangement were retained. All skull-specific images and formulas were replaced by placeholders. Source slide remains unchanged.

---

## 23 · Agentic graphics: program synthesis
<!-- slide: slide-ozf17ys8 -->

Agentic graphics-program synthesis. Conceptual comparison adapted for the blog, not a measured performance comparison.
Panel (a): a feed-forward model with trained weights phi predicts a scene in its prescribed output family.
Panel (b): theta is optimized under a fixed scene representation B and prescribed objective L. G denotes the target observations. This is a fixed-representation baseline, not a claim that every optimization method has immutable topology or structure.
Panel (c): the coding agent searches over the executable scene program Gamma. C executes it to yield B_Gamma. Views I_Gamma = R(B_Gamma), execution diagnostics, and edit checks inform revisions. Desired edits condition construction of the representation. The program and the editable scene are deliverables. Numerical fitting can occur within this agentic process. The diagram is conceptual and does not claim that any particular automated edit metric or loss is implemented.
The blue accent identifies the agent and program search. Gold identifies optimized parameters in the fixed-representation baseline. Teal identifies desired edits, editable output, and evaluation feedback. These meanings are always accompanied by text.
Sources: sections/01-introduction.md and sections/02-formulation.md of this blog, as read December 6, 2026. Cho et al., Agentic Geometric Perception, Figure 2 and related work: https://arxiv.org/pdf/2612.06322 . The paper searches over inference procedures; this adaptation focuses on synthesizing scene representations and edit controls.
All text, formulas, boxes and connectors are native DeckWerk objects. No web component or flattened figure image.

---

## 24 · Agentic graphics: program synthesis copy
<!-- slide: slide-6cpv199d -->

Agentic graphics-program synthesis. Conceptual comparison adapted for the blog, not a measured performance comparison.
Panel (a): a feed-forward model with trained weights phi predicts a scene in its prescribed output family.
Panel (b): theta is optimized under a fixed scene representation B and prescribed objective L. G denotes the target observations. This is a fixed-representation baseline, not a claim that every optimization method has immutable topology or structure.
Panel (c): the coding agent searches over the executable scene program Gamma. C executes it to yield B_Gamma. Views I_Gamma = R(B_Gamma), execution diagnostics, and edit checks inform revisions. Desired edits condition construction of the representation. The program and the editable scene are deliverables. Numerical fitting can occur within this agentic process. The diagram is conceptual and does not claim that any particular automated edit metric or loss is implemented.
The blue accent identifies the agent and program search. Gold identifies optimized parameters in the fixed-representation baseline. Teal identifies desired edits, editable output, and evaluation feedback. These meanings are always accompanied by text.
Sources: sections/01-introduction.md and sections/02-formulation.md of this blog, as read December 6, 2026. Cho et al., Agentic Geometric Perception, Figure 2 and related work: https://arxiv.org/pdf/2612.06322 . The paper searches over inference procedures; this adaptation focuses on synthesizing scene representations and edit controls.
All text, formulas, boxes and connectors are native DeckWerk objects. No web component or flattened figure image.

---

## 25 · Synthesizing editable scene programs
<!-- slide: slide-66e0pqon -->

Agentic graphics-program synthesis. Conceptual comparison adapted for the blog, not a measured performance comparison.
Panel (a): a feed-forward model with trained weights phi predicts a scene in its prescribed output family.
Panel (b): theta is optimized under a fixed scene representation B and prescribed objective L. G denotes the target observations. This is a fixed-representation baseline, not a claim that every optimization method has immutable topology or structure.
Panel (c): the coding agent searches over the executable scene program Gamma. C executes it to yield B_Gamma. Views I_Gamma = R(B_Gamma), execution diagnostics, and edit checks inform revisions. Desired edits condition construction of the representation. The program and the editable scene are deliverables. Numerical fitting can occur within this agentic process. The diagram is conceptual and does not claim that any particular automated edit metric or loss is implemented.
The agent can change the representation and the fitting method as well as the parameter values. In the running dog example, comparing renders with the source video tests fidelity. Moving the paw controls and checking for sliding or collapsed joints tests whether the model works under new poses. If the shape fails during a stride, the agent can revise the surface construction or the rig. Complexity includes the number of parts and controls needed for the intended edits.
The blue accent identifies the agent and program search. Gold identifies optimized parameters in the fixed-representation baseline. Teal identifies desired edits, editable output, and evaluation feedback. These meanings are always accompanied by text.
Sources: sections/01-introduction.md and sections/02-formulation.md of this blog, as read December 6, 2026. Cho et al., Agentic Geometric Perception, Figure 2 and related work: https://arxiv.org/pdf/2612.06322 . The paper searches over inference procedures; this adaptation focuses on synthesizing scene representations and edit controls.
All text, formulas, boxes and connectors are native DeckWerk objects. No web component or flattened figure image.
