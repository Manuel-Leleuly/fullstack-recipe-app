import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSignUpLogic } from "@/logic/useSignUpLogic";
import { authStyles } from "@/assets/styles/auth.styles";
import { Image } from "expo-image";
import { COLORS } from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect } from "react";

export default function SignUpScreen() {
  const router = useRouter();
  const {
    signUpForm,
    showPassword,
    onShowPasswordChange,
    onPendingVerificationChange,
    isLoading,
    error,
    isPendingVerification,
  } = useSignUpLogic();

  const { stopPendingVerification } = useLocalSearchParams<{
    stopPendingVerification: string;
  }>();

  useEffect(() => {
    if (stopPendingVerification) {
      onPendingVerificationChange(stopPendingVerification === "true");
      router.setParams({ stopPendingVerification: undefined });
    }
  }, [stopPendingVerification]);

  useEffect(() => {
    if (isPendingVerification && !isLoading) {
      router.push({
        pathname: "/(auth)/verify-email",
        params: {
          email: signUpForm.getFieldValue("email"),
        },
      });
    }
  }, [isPendingVerification, isLoading]);

  return (
    <View style={authStyles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={64}
        style={authStyles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={authStyles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View>
            <Image
              source={require("@/assets/images/i2.png")}
              style={authStyles.image}
              contentFit="contain"
            />
          </View>

          <Text style={authStyles.title}>Create Account</Text>

          {/* Email input */}
          <signUpForm.Field name="email">
            {(field) => (
              <View style={authStyles.inputContainer}>
                <TextInput
                  style={authStyles.textInput}
                  placeholder="Enter email"
                  placeholderTextColor={COLORS.textLight}
                  value={field.state.value}
                  onChangeText={field.handleChange}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            )}
          </signUpForm.Field>

          {/* Password Input */}
          <signUpForm.Field name="password">
            {(field) => (
              <View style={authStyles.inputContainer}>
                <TextInput
                  style={authStyles.textInput}
                  placeholder="Enter password"
                  placeholderTextColor={COLORS.textLight}
                  value={field.state.value}
                  onChangeText={field.handleChange}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                />
                <TouchableOpacity
                  style={authStyles.eyeButton}
                  onPress={onShowPasswordChange}
                >
                  <Ionicons
                    name={showPassword ? "eye-outline" : "eye-off-outline"}
                    size={20}
                    color={COLORS.textLight}
                  />
                </TouchableOpacity>
              </View>
            )}
          </signUpForm.Field>

          {/* Submit button */}
          <TouchableOpacity
            style={[
              authStyles.authButton,
              isLoading && authStyles.buttonDisabled,
            ]}
            onPress={signUpForm.handleSubmit}
            disabled={isLoading}
            activeOpacity={0.8}
          >
            <Text style={authStyles.buttonText}>
              {isLoading ? "Creating Account..." : "Sign Up"}
            </Text>
          </TouchableOpacity>

          {/* Sign In Link */}
          <TouchableOpacity
            style={authStyles.linkContainer}
            onPress={() => router.back()}
          >
            <Text style={authStyles.linkText}>
              Already have an account?{" "}
              <Text style={authStyles.link}>Sign in</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
