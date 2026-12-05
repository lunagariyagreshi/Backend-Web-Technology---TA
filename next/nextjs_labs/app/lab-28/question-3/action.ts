"use server";

export async function submitStudent(formData: FormData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const course = formData.get("course");

  console.log("----- Student Details -----");
  console.log("Name:", name);
  console.log("Email:", email);
  console.log("Course:", course);
}