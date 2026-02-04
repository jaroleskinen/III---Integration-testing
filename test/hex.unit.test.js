const { expect } = require("chai");
const { hexToRgb } = require("../src/hex");

describe("hexToRgb (unit)", () => {
  it("converts #ff00aa to correct rgb", () => {
    expect(hexToRgb("#ff00aa")).to.deep.equal({ r: 255, g: 0, b: 170 });
  });

  it("accepts hex without #", () => {
    expect(hexToRgb("00ff00")).to.deep.equal({ r: 0, g: 255, b: 0 });
  });

  it("throws error for invalid hex", () => {
    expect(() => hexToRgb("zzz")).to.throw("InvalidHex");
  });
});
