import Snapwatt from "./snapwatt.mdx";
import ParcelSortingRobot from "./parcel-sorting-robot.mdx";
import PipeClimbingRobot from "./pipe-climbing-robot.mdx";
import HelicalGearbox from "./helical-gearbox.mdx";

/** Case-study bodies, keyed by project slug (see projects in ../site.ts). */
export const caseStudies: Record<string, React.ComponentType> = {
  snapwatt: Snapwatt,
  "parcel-sorting-robot": ParcelSortingRobot,
  "pipe-climbing-robot": PipeClimbingRobot,
  "helical-gearbox": HelicalGearbox,
};
