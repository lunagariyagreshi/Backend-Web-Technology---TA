"use server";

type FormState = {
  error: string;
  success: string;
};

export async function validateForm(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const age = Number(formData.get("age"));

  // Validate Name
  if (!name) {
    return {
      error: "Name is required",
      success: "",
    };
  }

  // Validate Email
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      error: "Please enter a valid email",
      success: "",
    };
  }

  // Validate Age
  if (!Number.isInteger(age) || age < 18) {
    return {
      error: "Age must be 18 or above",
      success: "",
    };
  }

  // If all validations pass
  return {
    error: "",
    success: "Form submitted successfully!",
  };
}