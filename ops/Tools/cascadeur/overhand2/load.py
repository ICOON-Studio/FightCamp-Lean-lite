"""OVERHAND2: open a .casc into the live scene (AutoPhysics off first).  send.py load.py CASC=<path>"""
import traceback
try:
    app.get_tools_manager().get_tool('AutoPhysicsTool').editor(app.current_scene()).turn_off()
    csc.app.ProjectLoader.load_from(CASC, app.current_scene().domain_scene())
    print('loaded', CASC, app.current_scene().domain_scene().layers_viewer().frames_count(), 'frames')
except Exception:
    print('TRACEBACK', traceback.format_exc())
