import { useForm } from "@tanstack/react-form";
import { SignUpReqBody, SignUpReqBodySchema } from "@/api/auth/models/auth";
import { useMutation } from "@tanstack/react-query";
import { useSignUp } from "@clerk/clerk-expo";
import { useState } from "react";
import { Alert } from "react-native";

export const useSignUpLogic = () => {
  const { isLoaded, signUp } = useSignUp();

  const [isPendingVerification, setIsPendingVerification] =
    useState<boolean>(false);
  const [showPassword, setShowPassword] = useState(false);

  const signUpMutation = useMutation({
    mutationKey: ["signUp"],
    mutationFn: async (data: SignUpReqBody) => {
      if (!isLoaded) return;

      await signUp?.create({
        emailAddress: data.email,
        password: data.password,
      });
      await signUp?.prepareEmailAddressVerification({ strategy: "email_code" });

      setIsPendingVerification(true);
    },
    onError: (error) => {
      Alert.alert("Error", error.message ?? "Failed to create account");
    },
  });

  const signUpForm = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    validators: {
      onSubmit: SignUpReqBodySchema,
    },
    canSubmitWhenInvalid: false,
    onSubmit: async ({ value }) => signUpMutation.mutate(value),
  });

  const onShowPasswordChange = () => setShowPassword((prev) => !prev);
  const onPendingVerificationChange = (isPending: boolean) =>
    setIsPendingVerification(isPending);

  return {
    signUpForm,
    showPassword,
    onShowPasswordChange,
    onPendingVerificationChange,
    isPendingVerification,
    isLoading: signUpMutation.isPending,
    error: signUpMutation.error,
  };
};
