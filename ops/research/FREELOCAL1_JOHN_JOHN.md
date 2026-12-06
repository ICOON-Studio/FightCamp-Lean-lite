# FREELOCAL1_JOHN_JOHN - John answer (seat queue SQ383)

Brief: research/TASK_FREELOCAL1_JOHN.md
Sent: 2026-12-06 19:10 | collected: 2026-12-06 19:40 by Tools/seat_queue.py (the 30-min reconcile)
Verify the sources before using it.

---

On it. I'm pulling the video's description first, then opening each tool's own page to check the code and weights licences.

FREELOCAL1 is done. Only ZONOS3-Mini (the narrator voice) is clean to use with no strings at all. TRELLIS Studio is usable if you skip some options, and most of the mocap tools carry non-commercial licences. I read every page on 6 Dec 2026 and ran none of the tools. This is a reading of the licence texts, not legal advice, and the full note is in `/workspace/research/FREELOCAL1.md`.

**The description differs from the brief.** All 9 tools are there, plus 4 extras: H3 Character Sheet Designer, ZenTrainer (a trainer for small add-on models that teach a base model a style), inside-llm, and "Open Source Higgsfield" (a contest, not a tool). Also, 4DAnyone is not a mocap tool. It turns one video into videos from new angles, and the motion part inside it is GVHMR, which is non-commercial.

**1. ZONOS3-Mini** ([GitHub](https://github.com/Zyphra/ZONOS3-Mini), [Hugging Face](https://huggingface.co/Zyphra/ZONOS3-Mini))
- **What it does:** text to speech in 43 languages, with voice cloning from a short clip and control over emotion and pace.
- **What it needs:** the main server is Linux with NVIDIA. A C++ build also runs on CPU, CUDA, Metal or Vulkan, and there's a browser version. The weights are about 9 GB. Windows "depend[s] on the installed toolchain", so it isn't officially tested. Minimum GPU memory: not stated.
- **Code licence:** MIT ([licence](https://github.com/Zyphra/ZONOS3-Mini/blob/main/LICENSE)).
- **Weights licence:** "Model weights are released under Apache 2.0."
- **Output in a sold game:** yes. I saw no revenue cap, region limit or use list. Only clone a voice you have written consent for.
- **For us:** make the narrator lines offline and ship them as audio files.

**2. TRELLIS Studio** ([GitHub](https://github.com/yoslo59/TRELLIS-Studio), built on [Microsoft TRELLIS.2](https://github.com/microsoft/TRELLIS.2))
- **What it does:** turns photos into textured 3D models, can rig human figures, and exports to Blender, Unity and Unreal.
- **What it needs:** NVIDIA only. It has a Windows installer and an Ubuntu install, and its Windows guide says "at least 12,000 MiB of VRAM" for the high-detail setting. The original TRELLIS.2 says 24 GB and Linux only.
- **Code licence:** MIT ([licence](https://github.com/yoslo59/TRELLIS-Studio/blob/main/LICENSE)).
- **Weights licence:** TRELLIS.2 and UniRig (the rigging model) are MIT. It also uses Meta's DINOv3 image model, whose own licence is "royalty-free limited license" ([DINOv3 licence](https://github.com/yoslo59/TRELLIS-Studio/blob/main/licenses/DINOv3-LICENSE.md)). That licence adds trade-control and no-weapons rules.
- **Output in a sold game:** yes, with conditions:
  - Skip the optional text-to-motion model (CC BY-NC 4.0).
  - Skip the high-detail texture option, which uses FLUX.2 Klein under the FLUX Non-Commercial License and a non-commercial MeshLib licence.
  - Own the rights to the photos you feed in.
- **For us:** you already have your own 3D men, so it's for props: gloves, belts, ring items and set pieces.

**3. RGBMocap** ([GitHub](https://github.com/toyxyz/toyxyz_RGBMocap), [third-party notices](https://github.com/toyxyz/toyxyz_RGBMocap/blob/main/THIRD_PARTY_NOTICES.md))
- **What it does:** a Windows app that turns video into body, hand and face animation, exported as BVH or FBX or streamed live to Blender and Unreal. You pick one of several tracking models inside it.
- **What it needs:** 64-bit Windows and NVIDIA. The author's measured peaks are 3.5 GB (GEM-X) to 14.9 GB (FlowHMR), and it takes about 78 GB of disk.
- **Code licence:** MIT, but it "does not relicense ... model weights, registered body models".
- **Weights licence, by model:**
  - GVHMR, and the ExMR model built on it, are "Educational, research and nonprofit use only".
  - The [SMPL-X body model licence](https://smpl-x.is.tue.mpg.de/modellicense.html) bars "production of other artifacts for commercial purposes", and FlowHMR needs the related SMPL-H body model. A paid licence is sold through Meshcapade.
  - VGGT-Omega, PromptHMR and MAMMA are non-commercial.
  - [GEM-X](https://huggingface.co/nvidia/GEM-X) is the clean one. NVIDIA calls it "ready for commercial use", it uses NVIDIA's own body model, SOMA-X (Apache-2.0), and NVIDIA claims no rights over the output.
- **Output in a sold game:** no for every model except GEM-X. GEM-X is yes with conditions: ship NVIDIA's notice, and check the person-detector terms, which I didn't open. The rights to the fight footage itself are a separate question.
- **For us:** turn real fight video into animation. Use GEM-X, or use the other models only as reference you animate over by hand.

**4. 4DAnyone** ([GitHub](https://github.com/ant-research/4DAnyone), [licence table](https://huggingface.co/AntResearch/4DAnyone/blob/main/LICENSE.md))
- **What it does:** turns one video of one person into videos from many camera angles, plus a 3D splat scene (a 3D scene made of millions of soft points). It doesn't make a clean skeleton you can animate with.
- **What it needs:** it "peaks at 22 GB of CUDA memory". The video must be one person at 1080p or higher, in portrait. Operating system: not stated.
- **Code licence:** Apache-2.0.
- **Weights licence:** mixed:
  - The main model is Apache-2.0.
  - The speed-up add-on model, which is on by default, is CC BY-NC-SA 4.0.
  - The GVHMR model inside it is research and non-profit only.
  - The YOLOv8 detector is AGPL-3.0.
  - It also needs SMPL-X, which is non-commercial.
- **Output in a sold game:** no, as shipped.
- **For us:** not useful.

**5. MiniMax-H3-Image** ([GitHub](https://github.com/MiniMax-AI/MiniMax-H3-Image), [licence](https://github.com/MiniMax-AI/MiniMax-H3-Image/blob/main/LICENSE))
- **What it does:** a 33-billion-parameter model that makes and edits images. The files total about 204 GB.
- **What it needs:** minimum GPU memory isn't stated. The README points to setups "down to 12 GB cards", but I didn't open that page.
- **Code and weights licence:** both are under the MiniMax Community License. It covers everywhere "excluding the Excluded Territories": the EU, UK, South Korea and USA.
- **Output in a sold game:** no in practice. The ban covers outputs too, and Cyprus is in the EU. Even inside the allowed area, you need written permission above $1M a year in revenue and an on-screen "MiniMax-H3-Image" credit.
- **For us:** card art would have been the use, but it's blocked. Skip it.

**6. PAN 2** ([GitHub](https://github.com/ifm-ai/PAN2))
- **What it does:** a 29-billion-parameter model that turns text or an image into video of a simulated scene, up to 20 seconds.
- **What it needs:** a Linux data-centre setup. Exact GPU memory and Windows support: not stated.
- **Code and weights licence:** Apache-2.0 ([licence](https://github.com/ifm-ai/PAN2/blob/main/LICENSE)).
- **Output in a sold game:** yes. Its out-of-scope list bars deepfakes and IP infringement.
- **For us:** nothing.

**7. Paint a Plate** ([GitHub](https://github.com/AInVFX/ainvfx-paintaplate))
- **What it does:** a tool for ComfyUI (a free app for running image and video AI models) that paints visual-effects edits onto video footage.
- **What it needs:** "16 GB of VRAM at least" on NVIDIA, 79 GB of disk, and "the same on Windows and Linux".
- **Code licence:** Apache-2.0 ([licence](https://github.com/AInVFX/ainvfx-paintaplate/blob/main/LICENSE)).
- **Weights licence:** each model has its own:
  - [LTX-2](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2_x) is free below "$10,000,000" annual revenue.
  - FLUX 3 Image Klein allows commercial output only for companies "with less than US$5M" revenue.
  - Meta's SAM model has its own licence, and SeedVR2 is Apache-2.0.
- **Output in a sold game:** yes, with those revenue caps.
- **For us:** little use.

**8. Panorama Stickers** ([GitHub](https://github.com/nomadoor/ComfyUI-Panorama-Stickers))
- **What it does:** ComfyUI add-ons that place images in a 360° panorama and re-shoot it from any angle.
- **What it needs:** ComfyUI. GPU memory and operating system: not stated.
- **Code licence:** MIT ([licence](https://github.com/nomadoor/ComfyUI-Panorama-Stickers/blob/main/LICENSE)).
- **Weights licence:** it has none of its own. Its [panorama add-on model](https://huggingface.co/nomadoor/flux-2-klein-9B-360-erp-outpaint-lora) is listed as `flux-non-commercial-license-v2.1`.
- **Output in a sold game:** no with that add-on model. Otherwise it depends on which model you plug in.
- **For us:** minor, maybe arena backgrounds.

**9. SplatKit World** ([GitHub](https://github.com/mickmumpitz/ComfyUI-SplatKit-World))
- **What it does:** turns one image or prompt into a 3D splat world you can walk through.
- **What it needs:** "Plan for >= 24 GB VRAM, >= 64 GB RAM", on Windows or Linux.
- **Code licence:** MIT ([licence](https://github.com/mickmumpitz/ComfyUI-SplatKit-World/blob/main/LICENSE)).
- **Weights licence:** its main model, Krea 2, allows "commercial use only below USD 1M annual revenue". That's quoted from the repo, not from Krea's own licence file.
- **Output in a sold game:** yes, below that cap.
- **For us:** minor, since Godot has no built-in splat support.

**The two extras:** H3 Character Sheet Designer runs on MiniMax H3, so the same region ban applies. ZenTrainer is MIT and could train a consistent card-art style, but its face scorer is non-commercial, and anything you train keeps the base model's licence.

| Tool | What for us | Code licence | Weights licence | Commercial output OK? | Link |
|---|---|---|---|---|---|
| ZONOS3-Mini | Narrator voice | MIT | Apache-2.0 | Yes | [repo](https://github.com/Zyphra/ZONOS3-Mini) |
| TRELLIS Studio | Props and set pieces | MIT | MIT, plus DINOv3 custom | Yes, with conditions | [repo](https://github.com/yoslo59/TRELLIS-Studio) |
| RGBMocap | Mocap from fight video | MIT | Mixed, mostly non-commercial; GEM-X commercial | GEM-X only | [repo](https://github.com/toyxyz/toyxyz_RGBMocap) |
| 4DAnyone | None | Apache-2.0 | Mixed, non-commercial parts | No | [repo](https://github.com/ant-research/4DAnyone) |
| MiniMax-H3-Image | Card art (blocked) | Community License | Community License | No (EU, UK, US, Korea excluded) | [repo](https://github.com/MiniMax-AI/MiniMax-H3-Image) |
| PAN 2 | None | Apache-2.0 | Apache-2.0 | Yes | [repo](https://github.com/ifm-ai/PAN2) |
| Paint a Plate | Little | Apache-2.0 | LTX under $10M, FLUX under $5M | Yes, under the caps | [repo](https://github.com/AInVFX/ainvfx-paintaplate) |
| Panorama Stickers | Arena backgrounds | MIT | Add-on model FLUX non-commercial | Not with that add-on | [repo](https://github.com/nomadoor/ComfyUI-Panorama-Stickers) |
| SplatKit World | Arena splats | MIT | Krea 2 under $1M | Yes, under the cap | [repo](https://github.com/mickmumpitz/ComfyUI-SplatKit-World) |

**Top 3 for us**
1. **ZONOS3-Mini:** the cleanest fit, with MIT code, Apache weights, no cap and no region ban, and it covers the narrator. Test it on Windows first, since the README doesn't promise Windows.
2. **TRELLIS Studio:** good for props, with a Windows installer and a 12 GB reference. Use only the plain TRELLIS.2 and UniRig path.
3. **RGBMocap with GEM-X only:** the one mocap route that's clean on paper. Its author calls the quality "relatively low", and it tracks one person on a fixed camera, so clinches may fail.

I didn't open Krea's own licence, the 12 GB setup page for MiniMax, the person-detector licence in RGBMocap, or the gated FLUX 3 Klein licence file. Licences change, so re-read them before you ship. I also haven't copied the note to Beast or sent Claude the land note.
