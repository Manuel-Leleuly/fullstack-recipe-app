import { useRouter } from "expo-router";
import { useForm } from "@tanstack/react-form";
import { SignInReqBody, SignInReqBodySchema } from "@/api/auth/models/auth";
import { useSignIn } from "@clerk/clerk-react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Alert } from "react-native";

export const useSignInLogic = () => {
  const router = useRouter();
  const { signIn, setActive, isLoaded } = useSignIn();

  const [showPassword, setShowPassword] = useState(false);

  const signInMutation = useMutation({
    mutationKey: ["signIn"],
    mutationFn: async (data: SignInReqBody) => {
      if (!isLoaded) return;
      const result = await signIn?.create({
        identifier: data.email,
        password: data.password,
      });

      if (result.status === "complete") {
        await setActive({ session: result.createdSessionId });
      } else {
        Alert.alert("Error", "Sign in failed. Please try again.");
      }
    },
    onError: (error) => {
      Alert.alert("Error", error.message);
      console.error(JSON.stringify(error, null, 2));
    },
  });

  const signInForm = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    validators: {
      onSubmit: SignInReqBodySchema,
    },
    onSubmit: ({ value }) => {
      signInMutation.mutate(value);
    },
    canSubmitWhenInvalid: false,
  });

  const onShowPasswordChange = () => setShowPassword((prev) => !prev);

  return {
    signInForm,
    showPassword,
    onShowPasswordChange,
    isLoading: signInMutation.isPending,
    error: signInMutation.error,
  };
};
