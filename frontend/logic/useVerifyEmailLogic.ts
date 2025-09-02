import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { isClerkAPIResponseError, useSignUp } from "@clerk/clerk-expo";
import { Alert } from "react-native";
import { z } from "zod";

export const useVerifyEmailLogic = (email: string) => {
  const { isLoaded, signUp, setActive } = useSignUp();

  const verifyEmailMutation = useMutation({
    mutationKey: ["verifyEmail"],
    mutationFn: async (code: string) => {
      if (!isLoaded) return;

      const signUpAttempt = await signUp?.attemptEmailAddressVerification({
        code,
      });
      if (signUpAttempt.status === "complete") {
        await setActive({ session: signUpAttempt.createdSessionId });
      } else {
        throw new Error("Verification failed. Please try again");
      }
    },
    onError: (err) => {
      if (isClerkAPIResponseError(err)) {
        Alert.alert(
          "Error",
          err.errors?.[0].longMessage ?? "Verification failed",
        );
      } else if (err instanceof Error) {
        Alert.alert("Error", "Verification failed. Please try again.");
      }

      console.error(JSON.stringify(err, null, 2));
    },
  });

  const verifyEmailForm = useForm({
    defaultValues: {
      verificationCode: "",
    },
    validators: {
      onSubmit: z.object({
        verificationCode: z.string().nonempty("Code is required"),
      }),
    },
    onSubmit: ({ value }) => verifyEmailMutation.mutate(value.verificationCode),
  });

  return {
    verifyEmailForm,
    isLoading: verifyEmailMutation.isPending,
    error: verifyEmailMutation.error,
  };
};
