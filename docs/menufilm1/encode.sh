#!/bin/sh
# MENUFILM1 (S614): frames (tools/menufilm1_film.gd, 630 at 30 fps) -> the looping, graded film in its three homes.
#   sh docs/menufilm1/encode.sh <frames_dir> <work_dir>
# Loop: the last 1 s (frames 600-629, the lens is back where it started: its orbit and push are on a 20 s period) is
# cross-faded onto the first 1 s, so frame 599 flows into frame 0. Grade: soft (gblur 1.4), darker (gamma 0.8, whites capped at
# 74%), less colour, a vignette and a mild darkening toward the menu words' side (left). Limited colour range (tv) with bt709 tags:
# a full-range VP9 (the JPG frames' own range) does not decode in Edge (PIPELINE_ERROR_DECODE).
set -e
F="${1:-docs/menufilm1/frames}"; W="${2:-.}"
LOOP="[0:v]split=3[x][y][z];[x]trim=start_frame=600:end_frame=630,setpts=PTS-STARTPTS[t];[y]trim=start_frame=0:end_frame=30,setpts=PTS-STARTPTS[h];[z]trim=start_frame=30:end_frame=600,setpts=PTS-STARTPTS[m];[t][h]xfade=transition=fade:duration=1:offset=0[xf];[xf][m]concat=n=2:v=1[loop]"
GRADE='[loop]gblur=sigma=1.4,eq=saturation=0.8:gamma=0.8:brightness=-0.02,colorlevels=romax=0.74:gomax=0.74:bomax=0.77,vignette=angle=PI/4.2,format=gbrp[gv];gradients=s=1920x1080:c0=0x8a8a8a:c1=0xffffff:x0=0:y0=540:x1=1060:y1=540:n=2:d=20:r=30,format=gbrp[gr];[gv][gr]blend=all_mode=multiply:shortest=1,scale=out_range=tv,format=yuv420p[g]'
TAGS="-color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709"
ffmpeg -y -loglevel error -framerate 30 -i "$F/f_%04d.jpg" -filter_complex "$LOOP;$GRADE" -map "[g]" $TAGS -c:v libx264 -crf 10 -preset medium "$W/master.mp4"
ffmpeg -y -loglevel error -i "$W/master.mp4" -an $TAGS -c:v libvpx-vp9 -b:v 0 -crf 34 -row-mt 1 -deadline good -cpu-used 2 -pix_fmt yuv420p proto/mmaduel/web/img/menufilm1.webm
ffmpeg -y -loglevel error -i "$W/master.mp4" -an $TAGS -c:v libx264 -crf 23 -preset slow -pix_fmt yuv420p -movflags +faststart proto/mmaduel/web/img/menufilm1.mp4
ffmpeg -y -loglevel error -i "$W/master.mp4" -an -c:v libtheora -q:v 7 -pix_fmt yuv420p assets/video/menufilm1.ogv
ffmpeg -y -loglevel error -i "$W/master.mp4" -vf "select='not(mod(n\,75))',scale=640:-1,tile=4x2" -frames:v 1 docs/menufilm1/sheet_film.jpg
ffmpeg -y -loglevel error -i "$W/master.mp4" -vf "select='eq(n\,599)+eq(n\,0)',scale=640:-1,tile=2x1" -frames:v 1 docs/menufilm1/loop_seam.jpg
ls -l proto/mmaduel/web/img/menufilm1.webm proto/mmaduel/web/img/menufilm1.mp4 assets/video/menufilm1.ogv
