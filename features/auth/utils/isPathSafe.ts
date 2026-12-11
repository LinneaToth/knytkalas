export const isPathSafe = (requestedPath: string): boolean => {
  const validPaths = ["", "login", "onboarding", "dashboard", "invite"];

  if (!requestedPath) return false;

  let decodedPath;
  try {
    decodedPath = decodeURIComponent(requestedPath); //to prevent encoded risky paths slipping through the checks below (for instance, / would be %2F when encoded)
  } catch {
    return false;
  }
  const isBypass = decodedPath.startsWith("//") || decodedPath.startsWith("\\"); // to avoid open redirects, protocol relative URL (browser will accept anything past // as the domain)

  if (isBypass || !decodedPath.startsWith("/")) {
    return false;
  }

  const noQueriesPath = decodedPath.split("?")[0];
  const basePath = noQueriesPath.split("/")[1];

  return validPaths.includes(basePath);
};
