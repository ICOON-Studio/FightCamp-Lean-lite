"""CASCREFINE1: the Cascadeur pass on one imported + rigged take. STAGE:
  plant  - FEET PLANTED: every frame where a foot's controllers sit within LIFT cm of their own frame-0 height is held at
           its frame-0 place (no slide); over the last END frames both feet ease back to their frame-0 place (the guard),
           smoothstep. A foot that steps (lifts) keeps its step and only the landing is held. Prints the feet's end error.
  phys_on / phys_snap / phys_off - AutoPhysics by the app's own toolbar actions (one stage per request: it solves at idle).
Globals: END (frames, default 8), LIFT (cm, default 2.5)."""
import traceback
import numpy as np
try:
    END = int(globals().get('END', '8')); LIFT = float(globals().get('LIFT', '2.5'))
    sc = app.current_scene(); ds = sc.domain_scene()
    mv = ds.model_viewer(); dv = mv.data_viewer(); bv = mv.behaviour_viewer(); n = ds.layers_viewer().frames_count()
    N = {mv.get_object_name(o): o for o in mv.get_objects()}
    def did(nm):
        return bv.get_behaviour_data(bv.get_behaviour_by_name(N[nm], 'Transform'), 'global_position')
    if STAGE == 'plant':
        out = []
        for side in ('L', 'R'):
            names = [k for k in N if k.startswith('Robot:Bip01 %s ' % side) and (' Foot_' in k or ' Toe0_' in k) and
                     ('Point' in k)]
            D = {}
            for k in list(names):
                try:
                    D[k] = did(k)
                    dv.get_data_value(D[k], 0)
                except Exception:
                    names.remove(k)
            P = {k: np.array([dv.get_data_value(D[k], f) for f in range(n)], dtype=float) for k in names}
            ref = 'Robot:Bip01 %s Foot_MainPoint' % side
            y0 = P[ref][0][1]
            planted = [abs(P[ref][f][1] - y0) < LIFT for f in range(n)]
            # the place a planted stretch holds: where that stretch began (a step lands somewhere new and stays)
            hold = {}
            for k in names:
                hv = P[k].copy(); anchor = P[k][0].copy()
                for f in range(n):
                    if planted[f] and (f == 0 or not planted[f - 1]):
                        anchor = P[k][f].copy()
                    if planted[f]:
                        hv[f] = anchor
                for i in range(END):   # ease home over the last END frames
                    f = n - END + i
                    if f <= 0: continue
                    t = (i + 1) / END; s = t * t * (3 - 2 * t)
                    hv[f] = hv[f] * (1 - s) + P[k][0] * s
                hold[k] = hv
            def mod(me, ue, su):
                de = me.data_editor(); touched = set()
                for f in range(n):
                    for k in names:
                        de.set_data_value(D[k], f, hold[k][f].astype(np.float32)); touched.add(D[k])
                    su.run_update(touched, f)
            r = ds.modify_update('CASCREFINE1 plant %s' % side, mod)
            after = np.array([dv.get_data_value(D[ref], f) for f in range(n)], dtype=float)
            out.append('%s planted %d/%d frames, end off guard %.1f cm (was %.1f), slide max %.1f cm, ok=%s' % (
                side, sum(planted), n, float(np.linalg.norm(after[-1] - after[0])), float(np.linalg.norm(P[ref][-1] - P[ref][0])),
                max(float(np.linalg.norm(after[f + 1] - after[f])) for f in range(n - 1) if planted[f] and planted[f + 1]) if
                any(planted[f] and planted[f + 1] for f in range(n - 1)) else 0.0, r))
        print('PLANT', ' | '.join(out))
    elif STAGE == 'select':   # Snap to Auto Physics works on the selection: every controller, every frame (CASCTEST1 05)
        lv = ds.layers_viewer()
        ids = [o for o in mv.get_objects() if mv.get_object_type_name(o) in ('Point', 'Limb Direction', 'Box', 'Center of Mass')]
        layers = list(lv.all_layer_ids())
        def sel(*args):
            s = args[-1]
            s.take_layers_selector().set_full_selection_by_parts(layers, 0, n - 1)
            s.take_selector().select(set(ids), ids[0])
        print('select', ds.modify_with_session('CASCREFINE1 select all', sel), len(ids), 'objects', n, 'frames')
    else:
        ed = app.get_tools_manager().get_tool('AutoPhysicsTool').editor(sc); am = app.get_action_manager()
        if STAGE == 'phys_on':
            ed.turn_off(); am.call_action('AutoPhysicsTool.Switch Auto Physics'); print('AutoPhysics on')
        elif STAGE == 'phys_snap':
            am.call_action('AutoPhysicsTool.Snap to Auto Physics'); print('snapped')
        elif STAGE == 'phys_off':
            ed.turn_off(); print('AutoPhysics off')
except Exception:
    print('TRACEBACK', traceback.format_exc())
