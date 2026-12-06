import { KeyNames } from "./KeyNames";

export const ORIENTATION_ITEMS = ["rotateCW", "rotateCCW", "mirrorX", "mirrorY"] as const;
export type OrientationItem = typeof ORIENTATION_ITEMS[number];

// Default keys for the Edit > Rotate/Mirror commands (issue #460).  Plain letters are the
// element palette, so rotation hangs off Alt and the mirrors use the two free capitals;
// KiCad's R / Shift+R would have taken the resistor and the rail away.
export const ORIENTATION_DEFAULTS: Record<OrientationItem, number> = {
    rotateCW:  KeyNames.keyCodeToPlaceholder(82 /* R */, false, false, true, false),
    rotateCCW: KeyNames.keyCodeToPlaceholder(82 /* R */, true,  false, true, false),
    mirrorX:   "X".charCodeAt(0),
    mirrorY:   "Y".charCodeAt(0),
};

// Fill in a default only where the key is still free, so a user assignment always wins.
export function addOrientationDefaults(shortcuts: Map<number, string>): void {
    for (const item of ORIENTATION_ITEMS) {
        const key = ORIENTATION_DEFAULTS[item];
        if (!shortcuts.has(key))
            shortcuts.set(key, "cmd:edit:" + item);
    }
}