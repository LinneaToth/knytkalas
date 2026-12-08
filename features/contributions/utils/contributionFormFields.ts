//The raw values from ContributionForm, as strings. Returned together with expected errors so the form can be refilled
//with what the user typed (React 19 resets a form after its action has run, back to its defaultValues)
export type ContributionFormFields = {
  name: string;
  category: string;
  servings: string;
  description: string;
  contains: string[];
};

export const getContributionFormFields = (
  formData: FormData,
): ContributionFormFields => ({
  name: String(formData.get("name") ?? ""),
  category: String(formData.get("category") ?? ""),
  servings: String(formData.get("servings") ?? ""),
  description: String(formData.get("description") ?? ""),
  contains: formData.getAll("contains").map(String),
});
