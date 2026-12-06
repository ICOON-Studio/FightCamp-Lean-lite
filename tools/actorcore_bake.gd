extends "res://tools/cartwheel_bake.gd"
## ACTORCORE1 (S603, ops/research/ACTORCORE_S602.md): the 17 ActorCore motions he bought (Reallusion CC rig, "CC_Base_*",
## downloaded on the Male Robot for Blender at 60 fps into E:/FightCamp/packs/actorcore/Motion, outside the repo) onto our
## boxer: the Animo route (tools/animo_bake.gd) with the CC name table. bones / probe / lean= as tools/cartwheel_bake.gd.
##   <godot> --headless --audio-driver Dummy --path . --script res://tools/actorcore_bake.gd -- fbx=<abs fbx> takes=<stem> dir=<abs dir>

const CC := {
	"Hips": "CC_Base_Pelvis", "Spine": "CC_Base_Waist", "Chest": "CC_Base_Spine01", "UpperChest": "CC_Base_Spine02",
	"Neck": "CC_Base_NeckTwist01", "Head": "CC_Base_Head", "HeadTop": "CC_Base_Head",
	"LeftShoulder": "CC_Base_L_Clavicle", "LeftUpperArm": "CC_Base_L_Upperarm", "LeftLowerArm": "CC_Base_L_Forearm",
	"LeftHand": "CC_Base_L_Hand", "LeftHandEnd": "CC_Base_L_Mid1",
	"RightShoulder": "CC_Base_R_Clavicle", "RightUpperArm": "CC_Base_R_Upperarm", "RightLowerArm": "CC_Base_R_Forearm",
	"RightHand": "CC_Base_R_Hand", "RightHandEnd": "CC_Base_R_Mid1",
	"LeftUpperLeg": "CC_Base_L_Thigh", "LeftLowerLeg": "CC_Base_L_Calf", "LeftFoot": "CC_Base_L_Foot", "LeftToes": "CC_Base_L_ToeBase",
	"LeftToesEnd": "CC_Base_L_ToeBase",
	"RightUpperLeg": "CC_Base_R_Thigh", "RightLowerLeg": "CC_Base_R_Calf", "RightFoot": "CC_Base_R_Foot", "RightToes": "CC_Base_R_ToeBase",
	"RightToesEnd": "CC_Base_R_ToeBase",
}


func _bone_map() -> Dictionary:
	return CC
