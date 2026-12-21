package africa.pholoso.kiosk;

import android.app.ActivityManager;
import android.app.admin.DevicePolicyManager;
import android.content.Context;
import android.content.RestrictionsManager;
import android.os.Bundle;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** Android Lock Task. Without device management, Android asks the person first and calls it "app pinning". */
@CapacitorPlugin(name = "Kiosk")
public class KioskPlugin extends Plugin {

    private int state() {
        ActivityManager am = (ActivityManager) getContext().getSystemService(Context.ACTIVITY_SERVICE);
        return am == null ? ActivityManager.LOCK_TASK_MODE_NONE : am.getLockTaskModeState();
    }

    private boolean allowed() {
        DevicePolicyManager dpm = (DevicePolicyManager) getContext().getSystemService(Context.DEVICE_POLICY_SERVICE);
        return dpm != null && dpm.isLockTaskPermitted(getContext().getPackageName());
    }

    @PluginMethod
    public void status(PluginCall call) {
        int now = state();
        RestrictionsManager rm = (RestrictionsManager) getContext().getSystemService(Context.RESTRICTIONS_SERVICE);
        Bundle set = rm == null ? null : rm.getApplicationRestrictions();
        JSObject out = new JSObject();
        out.put("mode", now == ActivityManager.LOCK_TASK_MODE_LOCKED ? "locked" : now == ActivityManager.LOCK_TASK_MODE_PINNED ? "pinned" : "off");
        out.put("allowed", allowed());
        out.put("shared", set != null && set.getBoolean("shared_tablet", false));
        call.resolve(out);
    }

    @PluginMethod
    public void start(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            try {
                if (state() == ActivityManager.LOCK_TASK_MODE_NONE) getActivity().startLockTask();
                call.resolve();
            } catch (RuntimeException e) {
                call.reject("This tablet couldn't be locked to the app.", e);
            }
        });
    }

    @PluginMethod
    public void stop(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            try {
                if (state() != ActivityManager.LOCK_TASK_MODE_NONE) getActivity().stopLockTask();
                call.resolve();
            } catch (RuntimeException e) {
                call.reject("This tablet couldn't be unlocked here.", e);
            }
        });
    }
}
