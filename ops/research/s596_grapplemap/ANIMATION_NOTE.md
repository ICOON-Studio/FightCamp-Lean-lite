# Can GrappleMap's joints drive our ground pictures? (S596, GRAPPLEMAP2 step 6)

Verdict: YES as the source of the motion, NOT in under an hour - so no retarget was run (the brief: "else say what it would take").

What GrappleMap gives: per transition a few key frames (7,722 in all, ~5 a transition), each holding BOTH bodies as 23 joint
POSITIONS (no rotations, no bone lengths, no hands or face): head, neck, shoulders, elbows, wrists, hands, fingers, core,
hips, knees, ankles, heels, toes. proto/grapplemap/render2d.mjs already draws them as stick figures (GRAPPLEMAP1).

Why not an hour: our men are the MetaHuman rig (mh_boxer_01, 341 joints, scripts/fight3d/MHRig.gd). Driving it from positions
needs (1) a bone map 23 -> MetaHuman (hip / knee / ankle / shoulder / elbow / wrist / spine / neck / head, ~18 bones), (2) rotations
solved from the joint positions (each bone aimed at its child joint, the twist taken from a third joint: the hip line for
the spine, the elbow plane for the forearm), (3) a scale fit (their bodies are one size; ours differ), (4) the two men placed
on our mat with their floor contact kept, (5) frames in between (5 keys a move is too few: their own viewer interpolates).
Our closest tool, tools/afretarget_*.gd (S537), reads BONE ROTATIONS from an FBX; none of it reads positions. Estimated: one
day for a first transition (a GDScript reader of our cut, an aim solver in a new tool beside kneeroot_lib.gd, stills on the
hidden desktop through godot_slot), then about an hour a transition.

What it would buy: the ground pictures for the 35 ways (card art and the 3D view) from real recorded jiu-jitsu, instead of
hand-posed or bought clips - no bought pack covers guard passes and back takes for two bodies at once.
Recommendation: the card pictures first in 2D (render2d.mjs already makes them, the cut's ways are known), the 3D retarget
only once the owner has played the map and kept it. MetaHuman rig only (never MPFB).
