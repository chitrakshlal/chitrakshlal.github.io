// Experience and Outside Academics are shown together as one "Experience" list.
// Edit the entries in experience.js and outsideAcademics.js; this file just joins them.
import { experience } from './experience.js'
import { outsideAcademics } from './outsideAcademics.js'

export const allExperience = [...experience, ...outsideAcademics]
