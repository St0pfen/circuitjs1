import { describe, it, expect } from "vitest";
import { ORIENTATION_DEFAULTS, ORIENTATION_ITEMS, addOrientationDefaults } from "./OrientationShortcuts";
import { KeyNames } from "./KeyNames";

// Defaults for the four orientation commands.  They must not take a single-letter key
// away from the element palette: "r" is the resistor and "R" the rail (issue #460 proposed
// R/Shift+R), "x" is the text tool.  So the mirrors live on the free capitals X and Y,
// and rotating needs a modifier because no free letter is a useful mnemonic.
describe("orientation shortcut defaults", () => {
    it("seeds the four commands into an empty shortcut map", () => {
        const map = new Map<number, string>();
        addOrientationDefaults(map);
        const values = ORIENTATION_ITEMS.map(item => map.get(ORIENTATION_DEFAULTS[item]));
        expect(values).toEqual([
            "cmd:edit:rotateCW", "cmd:edit:rotateCCW", "cmd:edit:mirrorX", "cmd:edit:mirrorY",
        ]);
    });

    it("never overwrites a key the user already uses", () => {
        const map = new Map<number, string>([[88 /* X */, "DiodeElm"]]);
        addOrientationDefaults(map);
        // X is taken, so mirrorX must not be seeded; the other three still are
        expect(map.get(88)).toBe("DiodeElm");
        expect(map.size).toBe(4);
    });

    it("keeps the mirrors on the free capitals and rotation on the keydown path", () => {
        // 'X' and 'Y' are printable and unassigned in the element palette
        expect(ORIENTATION_DEFAULTS.mirrorX).toBe("X".charCodeAt(0));
        expect(ORIENTATION_DEFAULTS.mirrorY).toBe("Y".charCodeAt(0));
        // rotation must come in as a placeholder so it cannot shadow a printable shortcut
        for (const item of ["rotateCW", "rotateCCW"] as const)
            expect(ORIENTATION_DEFAULTS[item]).toBeGreaterThanOrEqual(300);
        expect(KeyNames.displayText(String.fromCharCode(ORIENTATION_DEFAULTS.rotateCW))).toBe("Alt-R");
        expect(KeyNames.displayText(String.fromCharCode(ORIENTATION_DEFAULTS.rotateCCW))).toBe("Alt-Shift-R");
    });

    it("is idempotent", () => {
        const map = new Map<number, string>();
        addOrientationDefaults(map);
        addOrientationDefaults(map);
        expect(map.size).toBe(4);
    });
});