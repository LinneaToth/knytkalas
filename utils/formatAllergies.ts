//Purpose of this function is to clean up the issue list a bit, if you are, for instance, vegan you probably know what that means. You don't need an explicit list with dairy, meat, shellfish etc.

import type { IssueType } from "@/generated/prisma";

//Hardcoded. I know. Looking forward to great fun to be had whenever dietary preferences are developed in this app.
const ANIMAL_ISSUES: IssueType[] = [
  "MEAT",
  "DAIRY",
  "LACTOSE",
  "EGG",
  "FISH",
  "SHELLFISH",
];

export const formatAllergies = (allergies: IssueType[]): string[] => {
  const isVegan = ANIMAL_ISSUES.every((issue) => allergies.includes(issue));
  if (!isVegan) {
    if (allergies.includes("DAIRY"))
      return allergies.filter((allergy) => allergy !== "LACTOSE");
    return allergies;
  }

  //Keep other allergies (gluten, nuts) alongside vegan
  const otherAllergies = allergies.filter(
    (allergy) => allergy !== "ANIMALBASED" && !ANIMAL_ISSUES.includes(allergy),
  );
  return ["VEGAN", ...otherAllergies];
};
