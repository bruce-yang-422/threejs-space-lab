// Jurić et al. (2008), bias-corrected geometric disk parameters, in kpc.
export const thin = { length: 2.6, height: .30 };
export const thick = { length: 3.6, height: .90 };
export const solarRadius = 8.275; // GRAVITY Collaboration (2021)
const localMidplaneRatio = .12;
// Integrating exp(-R/L - |z|/H) over the disk gives 4π L² H.
export const centralRatio = localMidplaneRatio * Math.exp(solarRadius * (1 / thick.length - 1 / thin.length));
const totalRatio = centralRatio * (thick.length / thin.length) ** 2 * thick.height / thin.height;
export const thickProbability = totalRatio / (1 + totalRatio);

const kmPerSecondToKpcPerMyr = 31557600e6 / 3.085677581491367e16;
export const patternRate = 39 * kmPerSecondToKpcPerMyr; // Portail et al. (2017), rad/Myr

export function orbitRate(radius) {
  // Eilers et al. (2019), linear fit about their adopted R0 = 8.122 kpc.
  // Interior to the fit, join continuously with constant angular speed.
  const r = Math.max(5, radius);
  return (229 - 1.7 * (r - 8.122)) * kmPerSecondToKpcPerMyr / r;
}
