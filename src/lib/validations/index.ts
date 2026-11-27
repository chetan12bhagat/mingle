import { z } from "zod";

export const ageValidationSchema = z.string().refine((dobString) => {
  const birthDate = new Date(dobString);
  if (isNaN(birthDate.getTime())) return false;
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age >= 18;
}, {
  message: "You must be at least 18 years old to join Mingle."
});

export const registrationSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters").max(50),
  email: z.string().email("Please provide a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  dateOfBirth: ageValidationSchema,
  agreeToTerms: z.literal(true, {
    errorMap: () => ({ message: "You must agree to Mingle's terms and community guidelines." })
  })
});

export const loginSchema = z.object({
  email: z.string().email("Please provide a valid email address"),
  password: z.string().min(1, "Password is required")
});

export const onboardingStep1Schema = z.object({
  firstName: z.string().min(2, "First name is required"),
  dateOfBirth: ageValidationSchema,
  phone: z.string().optional()
});

export const onboardingStep2Schema = z.object({
  gender: z.string().min(1, "Please specify your gender"),
  interestedIn: z.array(z.string()).min(1, "Please select at least one interest"),
  city: z.string().min(2, "City is required"),
  profession: z.string().min(2, "Profession is required"),
  education: z.string().optional(),
  languages: z.array(z.string()).min(1, "Select at least one language")
});

export const onboardingStep3Schema = z.object({
  relationshipIntent: z.enum(["long_term", "life_partner", "dating", "friendship", "figuring_out"])
});

export const likeSubmissionSchema = z.object({
  targetType: z.enum(["photo", "answer", "profile"]),
  targetId: z.string().optional(),
  introMessage: z.string().max(250, "Introductory message cannot exceed 250 characters").optional()
});

export const reportSchema = z.object({
  reportedProfileId: z.string(),
  reason: z.string().min(3, "Please choose a violation reason"),
  details: z.string().max(500, "Details cannot exceed 500 characters").optional()
});
